#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) { long long x = *(const long long*)a, y = *(const long long*)b; return (x > y) - (x < y); }
void lesson_costs(int n, const int* h, const int* s, const int* t, long long* cost) {
    static long long xs[100005], slope[400010], base[400010], old_m[4000010], old_b[4000010];
    static int where_at[4000010], stack[100005], marks[100005];
    for (int i = 1; i < n; i++) xs[i - 1] = t[i];
    qsort(xs, n - 1, sizeof(long long), by_value);
    int size = 0, top = 0, logged = 0;
    for (int i = 0; i < n - 1; i++)
        if (size == 0 || xs[size - 1] != xs[i]) xs[size++] = xs[i];
    long long inf = 1LL << 62;
    for (int i = 0; i < 4 * size + 4; i++) {
        slope[i] = 0;
        base[i] = inf;
    }
    for (int i = 0; i < n; i++) {
        cost[i] = 0;
        if (i > 0) {
            long long x = t[i], best = inf;
            int node = 1, lo = 0, hi = size - 1;
            while (1) {
                long long value = slope[node] * x + base[node];
                if (value < best) best = value;
                if (lo == hi) break;
                int mid = (lo + hi) / 2;
                if (x <= xs[mid]) { node = 2 * node; hi = mid; }
                else { node = 2 * node + 1; lo = mid + 1; }
            }
            cost[i] = best;
        }
        while (top > 0 && h[stack[top - 1]] <= h[i]) {
            int mark = marks[--top];
            while (logged > mark) {
                logged--;
                slope[where_at[logged]] = old_m[logged];
                base[where_at[logged]] = old_b[logged];
            }
        }
        stack[top] = i;
        marks[top++] = logged;
        if (size == 0) continue;
        long long m = s[i], b = cost[i];
        int node = 1, lo = 0, hi = size - 1;
        while (1) {
            int mid = (lo + hi) / 2;
            if (m * xs[mid] + b < slope[node] * xs[mid] + base[node]) {
                where_at[logged] = node;
                old_m[logged] = slope[node];
                old_b[logged] = base[node];
                logged++;
                long long pm = slope[node], pb = base[node];
                slope[node] = m;
                base[node] = b;
                m = pm;
                b = pb;
            }
            if (lo == hi) break;
            if (m * xs[lo] + b < slope[node] * xs[lo] + base[node]) { node = 2 * node; hi = mid; }
            else if (m * xs[hi] + b < slope[node] * xs[hi] + base[node]) { node = 2 * node + 1; lo = mid + 1; }
            else break;
        }
    }
}

int main(void) {
    static int h[100005], s[100005], t[100005];
    static long long cost[100005];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    for (int i = 0; i < n; i++) scanf("%d", &s[i]);
    for (int i = 0; i < n; i++) scanf("%d", &t[i]);
    lesson_costs(n, h, s, t, cost);
    for (int i = 0; i < n; i++) printf("%lld%c", cost[i], i + 1 < n ? ' ' : '\n');
    return 0;
}

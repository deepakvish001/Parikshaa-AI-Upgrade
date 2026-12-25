#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long v, x, y; } Sum;
#define NONE (-4000000000000000000LL)

/* Writes the best total a / total b in lowest terms into p_out and q_out. */
void best_stretch(int n, int L, const int* a, const int* b, long long* p_out, long long* q_out) {
    long long p = 0, q = 1;
    long long* c = (long long*)malloc(n * sizeof(long long));
    long long* sa = (long long*)calloc(n + 1, sizeof(long long));
    long long* sb = (long long*)calloc(n + 1, sizeof(long long));
    long long* pre = (long long*)calloc(n + 1, sizeof(long long));
    int* window = (int*)malloc(n * sizeof(int));
    while (1) {
        for (int i = 0; i < n; i++) {
            c[i] = a[i] * q - b[i] * p;
            sa[i + 1] = sa[i] + a[i];
            sb[i + 1] = sb[i] + b[i];
            pre[i + 1] = pre[i] + c[i];
        }
        Sum best = {NONE, 0, 1}, skipped = {NONE, 0, 1};
        int low = 0, head = 0, tail = 0;
        for (int r = 0; r < n; r++) {
            while (tail > head && c[window[tail - 1]] >= c[r]) tail--;
            window[tail++] = r;
            if (window[head] <= r - L) head++;
            if (r < L - 1) continue;
            if (skipped.v != NONE) {
                skipped.v += c[r];
                skipped.x += a[r];
                skipped.y += b[r];
            }
            int start = r - L + 1, k = window[head];
            Sum exact = {pre[r + 1] - pre[start] - c[k], sa[r + 1] - sa[start] - a[k], sb[r + 1] - sb[start] - b[k]};
            if (exact.v > skipped.v) skipped = exact;
            if (pre[start] < pre[low]) low = start;
            Sum whole = {pre[r + 1] - pre[low], sa[r + 1] - sa[low], sb[r + 1] - sb[low]};
            Sum last = {pre[r] - pre[low], sa[r] - sa[low], sb[r] - sb[low]};
            if (r - low >= L - 1 && last.v > skipped.v) skipped = last;
            Sum top = whole.v >= skipped.v ? whole : skipped;
            if (top.v > best.v) best = top;
        }
        if (best.v <= 0) break;
        long long x = best.x, y = best.y;
        while (y != 0) {
            long long t = x % y;
            x = y;
            y = t;
        }
        p = best.x / x;
        q = best.y / x;
    }
    *p_out = p;
    *q_out = q;
    free(c);
    free(sa);
    free(sb);
    free(pre);
    free(window);
}

int main(void) {
    int n, L;
    if (scanf("%d %d", &n, &L) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* b = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++) scanf("%d", &b[i]);
    long long p, q;
    best_stretch(n, L, a, b, &p, &q);
    printf("%lld %lld\n", p, q);
    return 0;
}

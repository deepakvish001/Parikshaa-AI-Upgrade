#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int marked[50005];
static int marked_count = 0;
static long long used = 0, limit_q = 0;

int ask(int l, int r) {
    if (++used > limit_q) {
        puts("Too many questions");
        exit(0);
    }
    int lo = 0, hi = marked_count;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (marked[mid] < l) lo = mid + 1;
        else hi = mid;
    }
    return lo < marked_count && marked[lo] <= r;
}

void find_marked(int n, int k, int* found) {
    long long size = 1;
    while (k * size * 2 <= n) size *= 2;
    int count = 0;
    long long start = 1;
    while (count < k) {
        int lo = start;
        int hi = start + size - 1 < n ? start + size - 1 : n;
        if (!ask(lo, hi)) {
            start = hi + 1LL;
            continue;
        }
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (ask(lo, mid)) hi = mid;
            else lo = mid + 1;
        }
        found[count++] = lo;
        start = lo + 1LL;
    }
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < k; i++) if (scanf("%d", &marked[i]) != 1) return 0;
    marked_count = k;
    int level = 31 - __builtin_clz(n / k);
    limit_q = (long long)k * (level + 3);
    static int answer[50005];
    find_marked(n, k, answer);
    for (int i = 0; i < k; i++) printf("%d%c", answer[i], i + 1 == k ? '\n' : ' ');
    return 0;
}

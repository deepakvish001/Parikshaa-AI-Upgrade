#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

static int bound(const long long* keys, int count, long long x) {
    int lo = 0, hi = count;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (keys[mid] < x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

/* d and c have n values. Return the largest total of coins. */
long long max_coins(int n, long long L, long long H, int G, const long long* d, const long long* c) {
    long long* keys = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) keys[i] = d[i];
    qsort(keys, n, sizeof(long long), by_value);
    int count = 0;
    for (int i = 0; i < n; i++)
        if (count == 0 || keys[count - 1] != keys[i]) keys[count++] = keys[i];
    int size = 1;
    while (size < count) size *= 2;
    long long* tree = (long long*)calloc(2 * size, sizeof(long long));
    long long* best = (long long*)calloc(n, sizeof(long long));
    long long answer = 0;
    for (int i = 0; i < n; i++) {
        int j = i - G - 1;
        if (j >= 0) {
            int node = bound(keys, count, d[j]) + size;
            for (; node && tree[node] < best[j]; node /= 2) tree[node] = best[j];
        }
        int lo = bound(keys, count, d[i] - H) + size;
        int hi = bound(keys, count, d[i] - L + 1) + size;
        long long top = 0;
        for (; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) {
                if (tree[lo] > top) top = tree[lo];
                lo++;
            }
            if (hi & 1) {
                --hi;
                if (tree[hi] > top) top = tree[hi];
            }
        }
        best[i] = top + c[i];
        if (best[i] > answer) answer = best[i];
    }
    free(keys);
    free(tree);
    free(best);
    return answer;
}

int main(void) {
    int n, G;
    long long L, H;
    if (scanf("%d %lld %lld %d", &n, &L, &H, &G) != 4) return 0;
    long long* d = (long long*)malloc(n * sizeof(long long));
    long long* c = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &d[i], &c[i]);
    printf("%lld\n", max_coins(n, L, H, G, d, c));
    free(d);
    free(c);
    return 0;
}

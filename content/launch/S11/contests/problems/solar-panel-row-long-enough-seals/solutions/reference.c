#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int higher_first(const void* a, const void* b) {
    return *(const int*)b - *(const int*)a;
}

/* h: the panel heights. Returns the number of good orders modulo 998244353. */
int count_rows(int n, int K, int* h) {
    const long long M = 998244353;
    qsort(h, n, sizeof(int), higher_first);
    int top = 0;
    for (int i = 0; i < n; i++) top += h[i];
    int w = top + 1;
    long long* ways = (long long*)calloc((size_t)(n + 2) * w, sizeof(long long));
    long long* fresh = (long long*)calloc((size_t)(n + 2) * w, sizeof(long long));
    ways[0] = 1;
    for (int i = 0; i < n; i++) {
        int x = h[i];
        memset(fresh, 0, (size_t)(n + 2) * w * sizeof(long long));
        int last = i < n - i + 1 ? i : n - i + 1;
        for (int j = 0; j <= last; j++)
            for (int s = 0; s <= top; s++) {
                long long v = ways[j * w + s];
                if (!v) continue;
                fresh[(j + 1) * w + s] = (fresh[(j + 1) * w + s] + v * (j + 1)) % M;
                if (j >= 1 && s + x <= top) fresh[j * w + s + x] = (fresh[j * w + s + x] + v * 2 * j) % M;
                if (j >= 2 && s + 2 * x <= top)
                    fresh[(j - 1) * w + s + 2 * x] = (fresh[(j - 1) * w + s + 2 * x] + v * (j - 1)) % M;
            }
        long long* t = ways;
        ways = fresh;
        fresh = t;
    }
    long long answer = 0;
    for (int s = K; s <= top; s++) answer = (answer + ways[w + s]) % M;
    free(ways);
    free(fresh);
    return (int)answer;
}

int main(void) {
    int n, K;
    if (scanf("%d %d", &n, &K) != 2) return 0;
    int h[75];
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    printf("%d\n", count_rows(n, K, h));
    return 0;
}

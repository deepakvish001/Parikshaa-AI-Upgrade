#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const long long MOD = 1000000007;
static int length;
static long long ways;

static void take(int other, long long w) {
    if (other > length) {
        length = other;
        ways = w;
    } else if (other == length) {
        ways = (ways + w) % MOD;
    }
}
/* Returns the length and writes the number of plans modulo 1000000007. */
int longest_plan(int m, const int* a, int n, int* plans) {
    int size = 1 << m;
    int* cnt = (int*)calloc(size, sizeof(int));
    for (int i = 0; i < n; i++) cnt[a[i]]++;
    int* lengths = (int*)malloc((size_t)size * m * sizeof(int));
    int* totals = (int*)malloc((size_t)size * m * sizeof(int));
    for (int v = 0; v < size; v++) {
        length = 0;
        ways = 0;
        if (cnt[v]) {
            for (int i = 0; i < m; i++)
                if (v >> i & 1) take(lengths[(v ^ (1 << i)) * m + i], totals[(v ^ (1 << i)) * m + i]);
            ways = (length ? ways : 1) * cnt[v] % MOD;
            length++;
        }
        for (int i = 0; i < m; i++) {
            lengths[v * m + i] = length;
            totals[v * m + i] = (int)ways;
            if (v >> i & 1) take(lengths[(v ^ (1 << i)) * m + i], totals[(v ^ (1 << i)) * m + i]);
        }
    }
    *plans = (int)ways;
    free(cnt);
    free(lengths);
    free(totals);
    return length;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int plans;
    int len = longest_plan(m, a, n, &plans);
    printf("%d %d\n", len, plans);
    free(a);
    return 0;
}

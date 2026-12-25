#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Page i says D mod m[i] = r[i]. Return the number of believable runs. */
long long count_runs(int n, const int* m, const int* r) {
    static int low[1000001], held[1000001], value[1000001], powers[100005][21], len[100005];
    const int top = 1000001;
    for (int p = 2; p * p < top; p++)
        if (!low[p])
            for (int x = p * p; x < top; x += p)
                if (!low[x]) low[x] = p;
    for (int i = 0; i < n; i++) {
        int x = m[i];
        len[i] = 0;
        while (x > 1) {
            int p = low[x] ? low[x] : x, q = 1;
            while (x % p == 0) {
                x /= p;
                q *= p;
                powers[i][len[i]++] = q;
            }
        }
    }
    long long total = 0;
    int left = 0;
    for (int right = 0; right < n; right++) {
        for (int i = 0; i < len[right]; i++) {
            int q = powers[right][i];
            while (held[q] && value[q] != r[right] % q) {
                for (int j = 0; j < len[left]; j++) held[powers[left][j]]--;
                left++;
            }
        }
        for (int i = 0; i < len[right]; i++) {
            int q = powers[right][i];
            held[q]++;
            value[q] = r[right] % q;
        }
        total += right - left + 1;
    }
    return total;
}

int main(void) {
    static int m[100005], r[100005];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d", &m[i], &r[i]);
    printf("%lld\n", count_runs(n, m, r));
    return 0;
}

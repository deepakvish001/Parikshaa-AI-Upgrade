#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* ns[i], rs[i] are the i-th question. Write the answers, modulo 1000000007, into out. */
void sack_piles(int t, const int* ns, const int* rs, long long* out) {
    const long long mod = 1000000007;
    int top = 0, m = 0;
    for (int i = 0; i < t; i++) if (ns[i] > top) top = ns[i];
    static long long gap[1000];
    static int sg[1000];
    for (long long k = 1; k * (3 * k - 1) / 2 <= top; k++) {
        int sign = k % 2 == 0 ? 1 : -1;
        gap[m] = k * (3 * k - 1) / 2;
        sg[m++] = sign;
        gap[m] = k * (3 * k + 1) / 2;
        sg[m++] = sign;
    }
    long long* part = (long long*)calloc(top + 1, sizeof(long long));
    part[0] = 1;
    for (int i = 1; i <= top; i++) {
        long long total = 0;
        for (int j = 0; j < m && gap[j] <= i; j++) total -= sg[j] * part[i - gap[j]];
        part[i] = (total % mod + mod) % mod;
    }
    for (int x = 0; x < t; x++) {
        long long total = part[ns[x]];
        for (int j = 0; j < m; j++) {
            long long cut = gap[j] * (rs[x] + 1LL);
            if (cut > ns[x]) break;
            total += sg[j] * part[ns[x] - cut];
        }
        out[x] = (total % mod + mod) % mod;
    }
    free(part);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    int* ns = (int*)malloc(t * sizeof(int));
    int* rs = (int*)malloc(t * sizeof(int));
    long long* out = (long long*)malloc(t * sizeof(long long));
    for (int i = 0; i < t; i++) if (scanf("%d %d", &ns[i], &rs[i]) != 2) return 0;
    sack_piles(t, ns, rs, out);
    for (int i = 0; i < t; i++) printf("%lld\n", out[i]);
    return 0;
}

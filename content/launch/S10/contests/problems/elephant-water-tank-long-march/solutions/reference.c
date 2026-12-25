#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define NEVER 1000000000000000000LL
static long long S[131072], C_[131072], NEED[131072];

static void leaf(int k, long long cap, long long v) {
    S[k] = v;
    C_[k] = v < 0 ? cap + v : cap;
    NEED[k] = cap + v >= 0 ? (v < 0 ? -v : 0) : NEVER;
}

static void pull(int k) {
    int x = 2 * k, y = 2 * k + 1;
    long long s = S[x] + S[y];
    long long c = C_[x] + S[y] < C_[y] ? C_[x] + S[y] : C_[y];
    long long need = NEED[y] - S[x] > NEED[x] ? NEED[y] - S[x] : NEED[x];
    if (C_[x] < NEED[y]) need = NEVER;
    S[k] = s;
    C_[k] = c;
    NEED[k] = need;
}
/* Operation j is (kind[j], at[j], val[j]). Writes the answers of kind 2 into out and returns how many. */
int long_march(long long cap, int n, const int* a, int q, const int* kind, const int* at, const int* val, int* out) {
    int size = 1, count = 0;
    while (size < n) size *= 2;
    for (int i = 0; i < size; i++) leaf(size + i, cap, i < n ? a[i] : 0);
    for (int k = size - 1; k > 0; k--) pull(k);
    for (int j = 0; j < q; j++) {
        int i = at[j];
        if (kind[j] == 1) {
            leaf(size + i - 1, cap, val[j]);
            for (int k = (size + i - 1) / 2; k > 0; k /= 2) pull(k);
            continue;
        }
        long long water = val[j];
        int k = size + i - 1, answer = -1;
        while (1) {
            if (water >= NEED[k]) {
                water = water + S[k] < C_[k] ? water + S[k] : C_[k];
                while (k & 1) k /= 2;
                if (k == 0) break;
                k++;
                continue;
            }
            while (k < size) {
                k *= 2;
                if (water >= NEED[k]) {
                    water = water + S[k] < C_[k] ? water + S[k] : C_[k];
                    k++;
                }
            }
            answer = k - size + 1;
            break;
        }
        if (answer > n) answer = -1;
        out[count++] = answer;
    }
    return count;
}

int main(void) {
    int n, q;
    long long cap;
    if (scanf("%d %d %lld", &n, &q, &cap) != 3) return 0;
    static int a[30005], kind[25005], at[25005], val[25005], out[25005];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int j = 0; j < q; j++) scanf("%d %d %d", &kind[j], &at[j], &val[j]);
    int count = long_march(cap, n, a, q, kind, at, val, out);
    for (int j = 0; j < count; j++) printf("%d\n", out[j]);
    return 0;
}

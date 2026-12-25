#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* mint[i] is the mint of tray i (0-based). Writes the count of question k into out[k]. */
void mint_pairs(int n, int D, const int* mint, int q, const int* a, const int* b, long long* out) {
    int limit = 1;
    while ((limit + 1) * (limit + 1) <= n) limit++;
    int* start = (int*)calloc(n + 3, sizeof(int));
    int* trays = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) start[mint[i] + 2]++;
    for (int m = 2; m <= n + 2; m++) start[m] += start[m - 1];
    for (int i = 0; i < n; i++) trays[start[mint[i] + 1]++] = i;
    long long** after = (long long**)calloc(n + 1, sizeof(long long*));
    long long** ahead = (long long**)calloc(n + 1, sizeof(long long*));
    for (int k = 0; k < q; k++) {
        int x = a[k], y = b[k];
        int fn = start[x + 1] - start[x], sn = start[y + 1] - start[y];
        long long total = 0;
        if (fn > limit) {
            if (!after[x]) {
                after[x] = (long long*)calloc(n + 1, sizeof(long long));
                int inside = 0;
                for (int j = 0; j < n; j++) {
                    if (j > D && mint[j - D - 1] == x) inside--;
                    after[x][mint[j]] += inside;
                    if (mint[j] == x) inside++;
                }
            }
            total = after[x][y];
        } else if (sn > limit) {
            if (!ahead[y]) {
                ahead[y] = (long long*)calloc(n + 1, sizeof(long long));
                int inside = 0;
                for (int i = n - 1; i >= 0; i--) {
                    if (i + D + 1 < n && mint[i + D + 1] == y) inside--;
                    ahead[y][mint[i]] += inside;
                    if (mint[i] == y) inside++;
                }
            }
            total = ahead[y][x];
        } else {
            const int* second = trays + start[y];
            int low = 0, high = 0;
            for (int p = start[x]; p < start[x + 1]; p++) {
                int i = trays[p];
                while (low < sn && second[low] <= i) low++;
                while (high < sn && second[high] <= i + D) high++;
                total += high - low;
            }
        }
        out[k] = total;
    }
}

int main(void) {
    int n, q, D;
    if (scanf("%d %d %d", &n, &q, &D) != 3) return 0;
    int* mint = (int*)malloc(n * sizeof(int));
    int* a = (int*)malloc(q * sizeof(int));
    int* b = (int*)malloc(q * sizeof(int));
    long long* out = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d", &mint[i]);
    for (int k = 0; k < q; k++) scanf("%d %d", &a[k], &b[k]);
    mint_pairs(n, D, mint, q, a, b, out);
    for (int k = 0; k < q; k++) printf("%lld\n", out[k]);
    return 0;
}

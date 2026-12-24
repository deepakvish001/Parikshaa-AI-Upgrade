#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long fewest_looks(int n, const int* freq, int h) {
    const long long far = 1000000000000LL;
    static long long first[101][101], second[101][101];
    long long (*best)[101] = first, (*now)[101] = second;
    long long total[101] = {0};
    for (int i = 0; i < n; i++) total[i + 1] = total[i] + freq[i];
    for (int l = 0; l <= n; l++)
        for (int r = l + 1; r <= n; r++) best[l][r] = far;
    for (int depth = 1; depth <= h; depth++) {
        for (int length = 1; length <= n; length++) {
            for (int l = 0; l + length <= n; l++) {
                int r = l + length;
                long long side = far;
                for (int m = l; m < r; m++)
                    if (best[l][m] + best[m + 1][r] < side) side = best[l][m] + best[m + 1][r];
                side += total[r] - total[l];
                now[l][r] = side < far ? side : far;
            }
        }
        long long (*swap)[101] = best;
        best = now;
        now = swap;
    }
    return best[0][n] < far ? best[0][n] : -1;
}

int main(void) {
    int n, h;
    if (scanf("%d %d", &n, &h) != 2) return 0;
    int freq[100];
    for (int i = 0; i < n; i++) scanf("%d", &freq[i]);
    printf("%lld\n", fewest_looks(n, freq, h));
    return 0;
}

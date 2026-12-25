#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[0..n-1] is the row of patrol sizes. Return the fewest patrols and write the largest possible patrol. */
int fewest_patrols(int n, const long long* a, long long* largest) {
    static long long total[505];
    static char can[505][505];
    long long top = 0;
    total[0] = 0;
    for (int i = 0; i < n; i++) {
        total[i + 1] = total[i] + a[i];
        if (a[i] > top) top = a[i];
    }
    for (int i = n - 1; i >= 0; i--) {
        can[i][i] = 1;
        int k = i;
        for (int j = i + 1; j < n; j++) {
            long long whole = total[j + 1] - total[i];
            can[i][j] = 0;
            while (3 * (total[k + 1] - total[i]) < whole) k++;
            for (int m = k; m < j && 3 * (total[m + 1] - total[i]) <= 2 * whole; m++) {
                if (can[i][m] && can[m + 1][j]) {
                    can[i][j] = 1;
                    if (whole > top) top = whole;
                    break;
                }
            }
        }
    }
    static int best[505];
    best[0] = 0;
    for (int j = 0; j < n; j++) {
        best[j + 1] = n + 1;
        for (int i = 0; i <= j; i++)
            if (can[i][j] && best[i] + 1 < best[j + 1]) best[j + 1] = best[i] + 1;
    }
    *largest = top;
    return best[n];
}

int main(void) {
    int n;
    static long long a[505];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    long long largest;
    int patrols = fewest_patrols(n, a, &largest);
    printf("%d %lld\n", patrols, largest);
    return 0;
}

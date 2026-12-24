#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long best_season_catch(int n, int k, const int* north, const int* south) {
    long long home[101], sea[101];
    for (int j = 0; j <= k; j++) home[j] = sea[j] = -1000000000000LL;
    home[0] = 0;
    for (int i = 0; i < n; i++) {
        for (int j = k; j >= 1; j--) {
            long long gain = j % 2 == 1 ? north[i] : south[i];
            long long old = sea[j];
            sea[j] = (old > home[j - 1] ? old : home[j - 1]) + gain;
            if (old > home[j]) home[j] = old;
        }
    }
    long long best = 0;
    for (int j = 0; j <= k; j++) {
        if (home[j] > best) best = home[j];
        if (sea[j] > best) best = sea[j];
    }
    return best;
}

int main(void) {
    static int north[5000], south[5000];
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &north[i]);
    for (int i = 0; i < n; i++) scanf("%d", &south[i]);
    printf("%lld\n", best_season_catch(n, k, north, south));
    return 0;
}

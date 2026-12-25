#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the smallest difference between the two shares. */
int smallest_gap(int n, const int* w) {
    int total = 0;
    for (int i = 0; i < n; i++) total += w[i];
    int half = total / 2;
    static char can[5001];
    can[0] = 1;
    for (int i = 0; i < n; i++) {
        for (int s = half; s >= w[i]; s--) {
            if (can[s - w[i]]) can[s] = 1;
        }
    }
    int best = half;
    while (!can[best]) best--;
    return total - 2 * best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int w[100];
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    printf("%d\n", smallest_gap(n, w));
    return 0;
}

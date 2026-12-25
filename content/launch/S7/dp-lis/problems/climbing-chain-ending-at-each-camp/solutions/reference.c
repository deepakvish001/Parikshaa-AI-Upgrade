#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes into best[i] the longest climb that ends at camp i. */
void climb_lengths(int n, const int* h, int* best) {
    for (int i = 0; i < n; i++) {
        best[i] = 1;
        for (int j = 0; j < i; j++)
            if (h[j] < h[i] && best[j] + 1 > best[i]) best[i] = best[j] + 1;
    }
}

int main(void) {
    int n;
    static int h[2005], best[2005];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    climb_lengths(n, h, best);
    for (int i = 0; i < n; i++) printf("%d ", best[i]);
    printf("\n");
    return 0;
}

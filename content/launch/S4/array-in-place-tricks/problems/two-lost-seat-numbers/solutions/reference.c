#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int m = n - 2;   /* seats on the chart */
    int *b = malloc(sizeof(int) * (size_t)(m > 0 ? m : 1));
    for (int i = 0; i < m; i++) scanf("%d", &b[i]);
    /* XOR of all seats and all chart seats = XOR of the 2 lost seats */
    int both = 0;
    for (int k = 1; k <= n; k++) both ^= k;
    for (int i = 0; i < m; i++) both ^= b[i];
    int low = both & -both;   /* a bit where the 2 lost seats differ */
    int g = 0;
    for (int k = 1; k <= n; k++)
        if (k & low) g ^= k;
    for (int i = 0; i < m; i++)
        if (b[i] & low) g ^= b[i];
    int p = g, q = both ^ g;
    if (p > q) { int t = p; p = q; q = t; }
    printf("%d %d\n", p, q);
    free(b);
    return 0;
}

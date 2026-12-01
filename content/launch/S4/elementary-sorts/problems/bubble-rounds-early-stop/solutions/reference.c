#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *h = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    /* passes = 1 + max over i of (children before i who are strictly taller), or 0 when n = 1 */
    int best = 0;
    for (int i = 0; i < n; i++) {
        int t = 0;
        for (int j = 0; j < i; j++)
            if (h[j] > h[i]) t++;
        if (t > best) best = t;
    }
    printf("%d\n", n > 1 ? best + 1 : 0);
    free(h);
    return 0;
}

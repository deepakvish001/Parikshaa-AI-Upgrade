#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d", &n) != 1) return 0;
    /* px[i] = a[1] ^ ... ^ a[i], px[0] = 0 (the XOR of no readings). */
    int *px = calloc((size_t)n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) {
        int x;
        scanf("%d", &x);
        px[i] = px[i - 1] ^ x;
    }
    int total = px[n];
    scanf("%d", &q);
    for (int k = 0; k < q; k++) {
        int l, r;
        scanf("%d %d", &l, &r);
        int inside = px[r] ^ px[l - 1];
        printf("%d %d\n", inside, total ^ inside);
    }
    free(px);
    return 0;
}

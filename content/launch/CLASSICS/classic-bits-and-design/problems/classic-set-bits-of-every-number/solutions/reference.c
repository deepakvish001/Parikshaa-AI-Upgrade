#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns a malloc'd array of n + 1 counts, for 0..n. */
int* lit_lamps(int n) {
    int* bits = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) bits[i] = bits[i >> 1] + (i & 1);
    return bits;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* bits = lit_lamps(n);
    for (int i = 0; i <= n; i++) printf("%d ", bits[i]);
    printf("\n");
    free(bits);
    return 0;
}

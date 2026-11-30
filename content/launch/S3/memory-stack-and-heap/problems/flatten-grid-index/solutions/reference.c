#include <stdio.h>
#include <stdlib.h>

/* One flat array of r * c values on the heap. Cell (i, j) is at (i - 1) * c + (j - 1). */
int main(void) {
    int r, c;
    if (scanf("%d %d", &r, &c) != 2) return 0;
    int *flat = malloc(sizeof(int) * (size_t)r * c);
    for (int k = 0; k < r * c; k++) scanf("%d", &flat[k]);
    int q;
    scanf("%d", &q);
    for (int k = 0; k < q; k++) {
        int i, j;
        scanf("%d %d", &i, &j);
        printf("%d\n", flat[(i - 1) * c + (j - 1)]);
    }
    free(flat);
    return 0;
}

#include <stdio.h>

static int a[100000];

/* Swap boxes 0 and 1, then 2 and 3, and so on, in place. With an odd length the last box stays. */
void swap_neighbour_pairs(int *a, int n) {
    for (int i = 0; i + 1 < n; i += 2) {
        int tmp = a[i];
        a[i] = a[i + 1];
        a[i + 1] = tmp;
    }
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    swap_neighbour_pairs(a, n);
    for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", a[i]);
    printf("\n");
    return 0;
}

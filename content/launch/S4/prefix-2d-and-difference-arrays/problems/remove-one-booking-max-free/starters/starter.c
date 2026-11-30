#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int D, n;
    if (scanf("%d %d", &D, &n) != 2) return 0;
    int *L = malloc(sizeof(int) * (size_t)n), *R = malloc(sizeof(int) * (size_t)n);
    for (int k = 0; k < n; k++) scanf("%d %d", &L[k], &R[k]);   /* booking k covers L[k]..R[k] */
    /* TODO: count how many bookings cover each day */
    /* TODO: find the booking whose cancel frees the fewest days */
    int best = 0;   /* TODO: the most days that stay booked */
    printf("%d\n", best);
    free(R);
    free(L);
    return 0;
}

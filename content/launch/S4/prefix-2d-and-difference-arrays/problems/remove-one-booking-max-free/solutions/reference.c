#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int D, n;
    if (scanf("%d %d", &D, &n) != 2) return 0;
    int *L = malloc(sizeof(int) * (size_t)n), *R = malloc(sizeof(int) * (size_t)n);
    int *d = calloc((size_t)(D + 2), sizeof(int));   /* d[D + 1] catches r = D */
    int *one = malloc(sizeof(int) * (size_t)(D + 1));
    for (int k = 0; k < n; k++) {
        scanf("%d %d", &L[k], &R[k]);
        d[L[k]] += 1;
        d[R[k] + 1] -= 1;
    }
    /* cover = bookings on this day; one[day] = days 1..day held by exactly 1 booking */
    int cover = 0, booked = 0;
    one[0] = 0;
    for (int day = 1; day <= D; day++) {
        cover += d[day];
        if (cover > 0) booked++;
        one[day] = one[day - 1] + (cover == 1 ? 1 : 0);
    }
    int least = D + 1;
    for (int k = 0; k < n; k++) {
        int lost = one[R[k]] - one[L[k] - 1];
        if (lost < least) least = lost;
    }
    printf("%d\n", booked - least);
    free(one);
    free(d);
    free(R);
    free(L);
    return 0;
}

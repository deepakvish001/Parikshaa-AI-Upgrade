#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int fewest_swaps(int* seat, int n) {
    int* where = (int*)calloc(n + 1, sizeof(int));
    int swaps = 0;
    for (int i = 0; i < n; i++) where[seat[i]] = i;
    for (int i = 0; i < n; i += 2) {
        int first = seat[i];
        int partner = first % 2 == 1 ? first + 1 : first - 1;
        if (seat[i + 1] != partner) {
            int other = seat[i + 1], j = where[partner];
            seat[i + 1] = partner;
            seat[j] = other;
            where[partner] = i + 1;
            where[other] = j;
            swaps++;
        }
    }
    free(where);
    return swaps;
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int* seat = (int*)malloc(2 * m * sizeof(int));
    for (int i = 0; i < 2 * m; i++) scanf("%d", &seat[i]);
    printf("%d\n", fewest_swaps(seat, 2 * m));
    free(seat);
    return 0;
}

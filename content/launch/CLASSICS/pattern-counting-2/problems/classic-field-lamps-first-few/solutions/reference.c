#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the number of neat moments. */
int count_moments(int n, const int* order) {
    int largest = 0, neat = 0;
    for (int step = 1; step <= n; step++) {
        if (order[step - 1] > largest) largest = order[step - 1];
        if (largest == step) neat++;
    }
    return neat;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* order = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &order[i]);
    printf("%d\n", count_moments(n, order));
    free(order);
    return 0;
}

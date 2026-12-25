#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_size(const void* a, const void* b) {
    return *(const int*)b - *(const int*)a;
}

/* Write into answer[i] the size of the smallest ruling group that has party i. */
void smallest_groups(int n, const int* seats, int* answer) {
    int* order = (int*)malloc(n * sizeof(int));
    long long total = 0;
    for (int i = 0; i < n; i++) {
        order[i] = seats[i];
        total += seats[i];
    }
    qsort(order, n, sizeof(int), by_size);
    long long taken = 0;
    int k = 0;
    while (2 * taken <= total) {
        taken += order[k];
        k++;
    }
    int kth = order[k - 1];
    long long rest = taken - kth;
    for (int i = 0; i < n; i++) answer[i] = (seats[i] >= kth || 2 * (rest + seats[i]) > total) ? k : k + 1;
    free(order);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* seats = (int*)malloc(n * sizeof(int));
    int* answer = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &seats[i]);
    smallest_groups(n, seats, answer);
    for (int i = 0; i < n; i++) printf("%d%c", answer[i], i + 1 < n ? ' ' : '\n');
    free(seats);
    free(answer);
    return 0;
}

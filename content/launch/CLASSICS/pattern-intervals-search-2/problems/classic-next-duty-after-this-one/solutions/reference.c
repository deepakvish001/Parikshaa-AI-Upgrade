#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_start(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

/* Writes the next duty of every duty into answer. */
void next_duty(int n, const int* starts, const int* ends, int* answer) {
    int (*order)[2] = malloc(n * sizeof(*order));
    for (int i = 0; i < n; i++) {
        order[i][0] = starts[i];
        order[i][1] = i + 1;
    }
    qsort(order, n, sizeof(*order), by_start);
    for (int i = 0; i < n; i++) {
        int low = 0, high = n;
        while (low < high) {
            int mid = (low + high) / 2;
            if (order[mid][0] < ends[i]) low = mid + 1;
            else high = mid;
        }
        answer[i] = low < n ? order[low][1] : -1;
    }
    free(order);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* starts = (int*)malloc(n * sizeof(int));
    int* ends = (int*)malloc(n * sizeof(int));
    int* answer = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &starts[i], &ends[i]);
    next_duty(n, starts, ends, answer);
    for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", answer[i]);
    printf("\n");
    free(starts);
    free(ends);
    free(answer);
    return 0;
}

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

/* starts[i] and ends[i] are visit i. Returns the largest number inside and writes its first minute. */
int fullest(int n, int* starts, int* ends, int* first_minute) {
    qsort(starts, n, sizeof(int), by_value);
    qsort(ends, n, sizeof(int), by_value);
    int inside = 0, best = 0, left = 0;
    for (int i = 0; i < n; i++) {
        while (left < n && ends[left] <= starts[i]) {
            left++;
            inside--;
        }
        inside++;
        if (inside > best) {
            best = inside;
            *first_minute = starts[i];
        }
    }
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* starts = (int*)malloc(n * sizeof(int));
    int* ends = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &starts[i], &ends[i]);
    int minute = 0;
    int best = fullest(n, starts, ends, &minute);
    printf("%d %d\n", best, minute);
    free(starts);
    free(ends);
    return 0;
}

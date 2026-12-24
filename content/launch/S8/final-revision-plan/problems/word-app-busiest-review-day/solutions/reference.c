#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_day(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}

/* Returns the day with the most reviews and writes the number of reviews. */
int busiest_day(const int* learned, int n, const int* gaps, int k, int* reviews) {
    int total = n * k, at = 0;
    int* days = (int*)malloc(total * sizeof(int));
    for (int i = 0; i < n; i++)
        for (int j = 0; j < k; j++) days[at++] = learned[i] + gaps[j];
    qsort(days, total, sizeof(int), by_day);
    int bestDay = 0, best = 0, run = 0, last = 0;
    for (int i = 0; i < total; i++) {
        run = days[i] == last ? run + 1 : 1;
        last = days[i];
        if (run > best) {
            best = run;
            bestDay = days[i];
        }
    }
    free(days);
    *reviews = best;
    return bestDay;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* learned = (int*)malloc(n * sizeof(int));
    int gaps[10];
    for (int i = 0; i < n; i++) scanf("%d", &learned[i]);
    for (int i = 0; i < k; i++) scanf("%d", &gaps[i]);
    int reviews;
    int day = busiest_day(learned, n, gaps, k, &reviews);
    printf("%d %d\n", day, reviews);
    free(learned);
    return 0;
}

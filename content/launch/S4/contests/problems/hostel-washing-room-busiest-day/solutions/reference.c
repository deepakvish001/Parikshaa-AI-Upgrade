#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the earliest most crowded day to out[0] and its number of students to out[1]. */
void busiest_day(int d, const int* a, int n, int* out) {
    int* same = (int*)calloc(d + 1, sizeof(int));
    int* washers = (int*)calloc(d + 1, sizeof(int));
    for (int i = 0; i < n; i++) same[a[i]]++;
    for (int v = 1; v <= d; v++) {
        if (same[v] == 0) continue;
        for (int day = v; day <= d; day += v) washers[day] += same[v];
    }
    int best = 1;
    for (int day = 2; day <= d; day++)
        if (washers[day] > washers[best]) best = day;
    out[0] = best;
    out[1] = washers[best];
    free(same);
    free(washers);
}

int main(void) {
    int n, d;
    if (scanf("%d %d", &n, &d) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int out[2];
    busiest_day(d, a, n, out);
    printf("%d %d\n", out[0], out[1]);
    free(a);
    return 0;
}

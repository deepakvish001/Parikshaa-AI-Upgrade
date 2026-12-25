#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* p: the gaps of the athletes. Returns the busiest day of 1..d and writes its number of athletes. */
int busiest_day(int n, int d, const int* p, int* how_many) {
    int* same = (int*)calloc(d + 1, sizeof(int));
    int* here = (int*)calloc(d + 1, sizeof(int));
    for (int i = 0; i < n; i++)
        if (p[i] <= d) same[p[i]]++;
    for (int g = 1; g <= d; g++) {
        if (same[g] == 0) continue;
        for (int day = g; day <= d; day += g) here[day] += same[g];
    }
    int best = 1;
    for (int day = 2; day <= d; day++)
        if (here[day] > here[best]) best = day;
    *how_many = here[best];
    free(same);
    free(here);
    return best;
}

int main(void) {
    int n, d;
    if (scanf("%d %d", &n, &d) != 2) return 0;
    int* p = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &p[i]);
    int how_many;
    int day = busiest_day(n, d, p, &how_many);
    printf("%d %d\n", day, how_many);
    free(p);
    return 0;
}

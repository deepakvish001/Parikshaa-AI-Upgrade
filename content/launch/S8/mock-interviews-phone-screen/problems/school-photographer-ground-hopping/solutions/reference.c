#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Match i runs from start[i] to end[i]; g minutes are needed between two matches. */
static int by_end(const void* a, const void* b) {
    const int* x = (const int*)a;
    const int* y = (const int*)b;
    return x[0] - y[0];
}
int most_matches(int n, int g, const int* start, const int* end) {
    int* games = (int*)malloc(2 * n * sizeof(int));
    for (int i = 0; i < n; i++) {
        games[2 * i] = end[i];
        games[2 * i + 1] = start[i];
    }
    qsort(games, n, 2 * sizeof(int), by_end);
    int taken = 0;
    long long free_at = 0;
    for (int i = 0; i < n; i++) {
        if (games[2 * i + 1] >= free_at) {
            taken++;
            free_at = (long long)games[2 * i] + g;
        }
    }
    free(games);
    return taken;
}

int main(void) {
    int n, g;
    if (scanf("%d %d", &n, &g) != 2) return 0;
    int* start = (int*)malloc(n * sizeof(int));
    int* end = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &start[i], &end[i]);
    printf("%d\n", most_matches(n, g, start, end));
    free(start);
    free(end);
    return 0;
}

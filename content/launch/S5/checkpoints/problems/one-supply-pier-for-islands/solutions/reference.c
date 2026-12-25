#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_position(const void* a, const void* b) {
    return ((const int*)a)[0] - ((const int*)b)[0];
}

/* Returns the position and writes the total sailing. */
int best_pier(int n, const int* pos, const int* people, long long* total_sailing) {
    int (*islands)[2] = malloc((size_t)n * sizeof(*islands));
    long long everyone = 0, seen = 0, total = 0;
    for (int i = 0; i < n; i++) {
        islands[i][0] = pos[i];
        islands[i][1] = people[i];
        everyone += people[i];
    }
    qsort(islands, n, sizeof(*islands), by_position);
    int pier = 0;
    for (int i = 0; i < n; i++) {
        seen += islands[i][1];
        if (2 * seen >= everyone) {
            pier = islands[i][0];
            break;
        }
    }
    for (int i = 0; i < n; i++) total += (long long)people[i] * abs(pos[i] - pier);
    free(islands);
    *total_sailing = total;
    return pier;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* pos = malloc((size_t)n * sizeof(int));
    int* people = malloc((size_t)n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &pos[i]);
    for (int i = 0; i < n; i++) scanf("%d", &people[i]);
    long long total;
    int pier = best_pier(n, pos, people, &total);
    printf("%d %lld\n", pier, total);
    free(pos);
    free(people);
    return 0;
}

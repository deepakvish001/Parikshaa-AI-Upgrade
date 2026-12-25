#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the length of the longest stretch with twice as many U as C, and writes its start. */
int fair_stretch(const char* log, int* start) {
    int n = (int)strlen(log);
    int* first = (int*)malloc((3 * n + 1) * sizeof(int));
    for (int i = 0; i <= 3 * n; i++) first[i] = -1;
    int total = 2 * n, best = 0;
    *start = 0;
    first[total] = 0;
    for (int i = 1; i <= n; i++) {
        total += log[i - 1] == 'U' ? 1 : -2;
        if (first[total] < 0) first[total] = i;
        else if (i - first[total] > best) {
            best = i - first[total];
            *start = first[total] + 1;
        }
    }
    free(first);
    return best;
}

int main(void) {
    static char log[100005];
    if (scanf("%100000s", log) != 1) return 0;
    int start;
    int length = fair_stretch(log, &start);
    printf("%d %d\n", length, start);
    return 0;
}

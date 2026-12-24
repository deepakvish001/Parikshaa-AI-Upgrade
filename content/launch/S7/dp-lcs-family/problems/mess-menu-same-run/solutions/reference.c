#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the length and writes the starting position in a. */
int same_run(const char* a, const char* b, int* start) {
    int n = strlen(a), m = strlen(b), best = 0;
    int* row = (int*)calloc(m + 1, sizeof(int));
    *start = 0;
    for (int i = 1; i <= n; i++) {
        for (int j = m; j >= 1; j--) {
            row[j] = a[i - 1] == b[j - 1] ? row[j - 1] + 1 : 0;
            if (row[j] > best) {
                best = row[j];
                *start = i - row[j] + 1;
            }
        }
    }
    free(row);
    return best;
}

int main(void) {
    static char a[1600], b[1600];
    if (scanf("%1599s %1599s", a, b) != 2) return 0;
    int start;
    int len = same_run(a, b, &start);
    printf("%d %d\n", len, start);
    return 0;
}

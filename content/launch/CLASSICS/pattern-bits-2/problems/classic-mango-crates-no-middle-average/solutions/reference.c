#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes 1..n, each once, in a fair order into row. */
void arrange(int n, int* row) {
    int* grown = (int*)malloc(n * sizeof(int));
    int length = 1;
    row[0] = 1;
    for (int size = 1; size < n; size *= 2) {
        int at = 0;
        for (int i = 0; i < length; i++)
            if (2 * row[i] - 1 <= n) grown[at++] = 2 * row[i] - 1;
        for (int i = 0; i < length; i++)
            if (2 * row[i] <= n) grown[at++] = 2 * row[i];
        length = at;
        for (int i = 0; i < length; i++) row[i] = grown[i];
    }
    free(grown);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t-- > 0) {
        int n;
        if (scanf("%d", &n) != 1) return 0;
        int* row = (int*)malloc(n * sizeof(int));
        arrange(n, row);
        for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", row[i]);
        printf("\n");
        free(row);
    }
    return 0;
}

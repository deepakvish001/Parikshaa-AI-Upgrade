#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Shelf i has len[i] numbers in rows[i]. Write all numbers into out[] in reading order. */
void diagonal_order(int n, const int* len, int* const* rows, int* out) {
    int total = 0, slants = 0;
    for (int i = 0; i < n; i++) {
        total += len[i];
        if (i + len[i] > slants) slants = i + len[i];
    }
    /* start[d] is the place in out[] where slant d begins */
    int* start = (int*)calloc((size_t)slants + 1, sizeof(int));
    for (int i = 0; i < n; i++)
        for (int j = 0; j < len[i]; j++) start[i + j + 1]++;
    for (int d = 1; d <= slants; d++) start[d] += start[d - 1];
    for (int i = n - 1; i >= 0; i--)
        for (int j = 0; j < len[i]; j++) out[start[i + j]++] = rows[i][j];
    free(start);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* len = (int*)malloc(sizeof(int) * n);
    int** rows = (int**)malloc(sizeof(int*) * n);
    int total = 0;
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &len[i]) != 1) return 0;
        rows[i] = (int*)malloc(sizeof(int) * len[i]);
        for (int j = 0; j < len[i]; j++) scanf("%d", &rows[i][j]);
        total += len[i];
    }
    int* out = (int*)malloc(sizeof(int) * total);
    diagonal_order(n, len, rows, out);
    for (int i = 0; i < total; i++) printf(i ? " %d" : "%d", out[i]);
    printf("\n");
    for (int i = 0; i < n; i++) free(rows[i]);
    free(rows);
    free(len);
    free(out);
    return 0;
}

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Pumps are 1..n, 0 means no channel. Fills total[0..k-1] (room for n) and returns k. */
int line_totals(int n, const int* crates, const int* left, const int* right, long long* total) {
    int* pumps = (int*)malloc((n + 1) * sizeof(int));
    int* at = (int*)malloc((n + 1) * sizeof(int));
    int top = 0, lines = 0;
    pumps[top] = 1;
    at[top++] = 0;
    while (top > 0) {
        top--;
        int pump = pumps[top], line = at[top];
        if (line == lines) total[lines++] = 0;
        while (pump != 0) {
            total[line] += crates[pump];
            if (left[pump] != 0) {
                pumps[top] = left[pump];
                at[top++] = line + 1;
            }
            pump = right[pump];
        }
    }
    free(pumps);
    free(at);
    return lines;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* crates = (int*)calloc(n + 1, sizeof(int));
    int* left = (int*)calloc(n + 1, sizeof(int));
    int* right = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d %d %d", &crates[i], &left[i], &right[i]);
    long long* total = (long long*)calloc(n, sizeof(long long));
    int k = line_totals(n, crates, left, right, total);
    printf("%d\n", k);
    for (int i = 0; i < k; i++) printf("%s%lld", i ? " " : "", total[i]);
    printf("\n");
    free(crates);
    free(left);
    free(right);
    free(total);
    return 0;
}

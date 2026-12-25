#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* marks[k] = line[k] XOR line[k + 1]. Fills line with the n tokens. */
void restore_line(int n, const int* marks, int* line) {
    int first = 0;
    for (int token = 1; token <= n; token++) first ^= token;
    for (int k = 1; k < n - 1; k += 2) first ^= marks[k];
    line[0] = first;
    for (int k = 0; k < n - 1; k++) line[k + 1] = line[k] ^ marks[k];
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* marks = (int*)malloc(n * sizeof(int));
    int* line = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n - 1; i++)
        if (scanf("%d", &marks[i]) != 1) return 0;
    restore_line(n, marks, line);
    for (int i = 0; i < n; i++) printf("%d%c", line[i], i + 1 < n ? ' ' : '\n');
    free(marks);
    free(line);
    return 0;
}

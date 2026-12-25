#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* need[i] is the number of hearings of case i+1. Writes n expected closing days into answer. */
void closing_days(int n, const int* need, double* answer) {
    int top = 0;
    for (int i = 0; i < n; i++)
        if (need[i] > top) top = need[i];
    int* cnt = (int*)calloc(top + 1, sizeof(int));
    double* row = (double*)calloc(3 * (top + 1), sizeof(double));
    double *total = row + top + 1, *own = row + 2 * (top + 1);
    for (int i = 0; i < n; i++) cnt[need[i]]++;
    for (int a = 1; a <= top; a++) {
        double left = 0.0, add = 0.0;
        for (int b = 1; b <= top; b++) {
            left = (row[b] + left + 1.0) * 0.5;
            row[b] = left;
            add += cnt[b] * left;
        }
        total[a] = add;
        own[a] = row[a];
    }
    for (int i = 0; i < n; i++) answer[i] = need[i] + total[need[i]] - own[need[i]];
    free(cnt);
    free(row);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* need = (int*)malloc(n * sizeof(int));
    double* answer = (double*)malloc(n * sizeof(double));
    for (int i = 0; i < n; i++) scanf("%d", &need[i]);
    closing_days(n, need, answer);
    for (int i = 0; i < n; i++) printf("%.7f ", answer[i]);
    printf("\n");
    free(need);
    free(answer);
    return 0;
}

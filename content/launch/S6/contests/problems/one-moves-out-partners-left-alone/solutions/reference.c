#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* pair i is a[i], b[i]. Returns the student and writes the count. */
int who_moves(int n, int m, const int* a, const int* b, int* left) {
    int* degree = (int*)calloc(n + 1, sizeof(int));
    int* alone = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < m; i++) {
        degree[a[i]]++;
        degree[b[i]]++;
    }
    for (int i = 0; i < m; i++) {
        if (degree[b[i]] == 1) alone[a[i]]++;
        if (degree[a[i]] == 1) alone[b[i]]++;
    }
    int best = 1;
    for (int v = 2; v <= n; v++)
        if (alone[v] > alone[best]) best = v;
    *left = alone[best];
    free(degree);
    free(alone);
    return best;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    int left;
    int student = who_moves(n, m, a, b, &left);
    printf("%d %d\n", student, left);
    free(a);
    free(b);
    return 0;
}

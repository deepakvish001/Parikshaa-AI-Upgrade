#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* corridor i joins a[i] and b[i]. Write the mats of room r into mats[r - 1]. */
void mat_count(int n, int m, const int* a, const int* b, int* mats) {
    for (int i = 0; i < n; i++) mats[i] = 0;
    for (int i = 0; i < m; i++) {
        mats[a[i] - 1]++;
        mats[b[i] - 1]++;
    }
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    int* mats = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    mat_count(n, m, a, b, mats);
    for (int i = 0; i < n; i++) printf("%d ", mats[i]);
    printf("\n");
    return 0;
}

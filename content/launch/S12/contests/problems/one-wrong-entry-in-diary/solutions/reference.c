#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns how many positions of diary can be struck out. */
int strike_choices(const int* diary, int m, const int* record, int n) {
    int* need = (int*)malloc((m + 1) * sizeof(int));
    int* start = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i <= m; i++) {
        need[i] = n + 1;
        start[i] = -1;
    }
    need[0] = 0;
    for (int j = 0, k = 0; j < n; j++)
        if (k < m && record[j] == diary[k]) need[++k] = j + 1;
    start[m] = n;
    for (int j = n - 1, k = m - 1; j >= 0; j--)
        if (k >= 0 && record[j] == diary[k]) start[k--] = j;
    int total = 0;
    for (int i = 0; i < m; i++)
        if (need[i] <= start[i + 1]) total++;
    free(need);
    free(start);
    return total;
}

int main(void) {
    int m, n;
    if (scanf("%d %d", &m, &n) != 2) return 0;
    int* diary = (int*)malloc(m * sizeof(int));
    int* record = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d", &diary[i]);
    for (int i = 0; i < n; i++) scanf("%d", &record[i]);
    printf("%d\n", strike_choices(diary, m, record, n));
    free(diary);
    free(record);
    return 0;
}

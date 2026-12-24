#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* need[s] for s = 1..m. Writes the series left into left (bottom first) and returns how many. */
int left_on_cart(int n, int m, const int* need, const int* book, int* left) {
    int* together = (int*)malloc(n * sizeof(int));
    int* series = (int*)malloc(n * sizeof(int));
    int top = 0;
    for (int i = 0; i < n; i++) {
        int s = book[i];
        if (top > 0 && series[top - 1] == s) together[top - 1]++;
        else {
            series[top] = s;
            together[top++] = 1;
        }
        if (together[top - 1] == need[s]) top--;
    }
    int total = 0;
    for (int i = 0; i < top; i++)
        for (int j = 0; j < together[i]; j++) left[total++] = series[i];
    free(together);
    free(series);
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* need = (int*)calloc(m + 1, sizeof(int));
    int* book = (int*)malloc(n * sizeof(int));
    int* left = (int*)malloc(n * sizeof(int));
    for (int s = 1; s <= m; s++) scanf("%d", &need[s]);
    for (int i = 0; i < n; i++) scanf("%d", &book[i]);
    int total = left_on_cart(n, m, need, book, left);
    printf("%d\n", total);
    for (int i = 0; i < total; i++) printf("%d%c", left[i], i + 1 < total ? ' ' : '\n');
    free(need);
    free(book);
    free(left);
    return 0;
}

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* change holds the map row by row (n * m numbers). Return the smallest start, or -1. */
int start_money(int n, int m, const int* change, int cap) {
    int closed = cap + 1;
    int* need = (int*)malloc(m * sizeof(int));
    for (int j = 0; j < m; j++) need[j] = closed;
    for (int i = n - 1; i >= 0; i--) {
        for (int j = m - 1; j >= 0; j--) {
            int right = j + 1 < m ? need[j + 1] : closed;
            int after = need[j] < right ? need[j] : right;
            if (i == n - 1 && j == m - 1) after = 0;
            int before = after - change[i * m + j];
            if (before < 0) before = 0;
            need[j] = (after <= cap && before <= cap) ? before : closed;
        }
    }
    int answer = need[0] <= cap ? need[0] : -1;
    free(need);
    return answer;
}

int main(void) {
    int n, m, cap;
    if (scanf("%d %d %d", &n, &m, &cap) != 3) return 0;
    int* change = (int*)malloc((size_t)n * m * sizeof(int));
    for (int i = 0; i < n * m; i++) scanf("%d", &change[i]);
    printf("%d\n", start_money(n, m, change, cap));
    free(change);
    return 0;
}

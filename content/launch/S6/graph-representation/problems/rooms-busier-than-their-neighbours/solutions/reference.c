#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* corridor i joins a[i] and b[i]. Return how many rooms need a prefect. */
int busy_rooms(int n, int m, const int* a, const int* b) {
    long long* doors = (long long*)calloc(n + 1, sizeof(long long));
    long long* total = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < m; i++) {
        doors[a[i]]++;
        doors[b[i]]++;
    }
    for (int i = 0; i < m; i++) {
        total[a[i]] += doors[b[i]];
        total[b[i]] += doors[a[i]];
    }
    int answer = 0;
    for (int r = 1; r <= n; r++)
        if (doors[r] * doors[r] > total[r]) answer++;
    free(doors);
    free(total);
    return answer;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc((m + 1) * sizeof(int));
    int* b = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%d\n", busy_rooms(n, m, a, b));
    return 0;
}

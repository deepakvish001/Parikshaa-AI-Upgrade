#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long rework_cost(const int* a, int n, const int* b, int m, long long f) {
    long long* row = (long long*)malloc((m + 1) * sizeof(long long));
    for (int j = 0; j <= m; j++) row[j] = j * f;
    for (int i = 1; i <= n; i++) {
        long long diag = row[0];
        row[0] = i * f;
        for (int j = 1; j <= m; j++) {
            long long best = diag + abs(a[i - 1] - b[j - 1]);
            diag = row[j];
            if (diag + f < best) best = diag + f;
            if (row[j - 1] + f < best) best = row[j - 1] + f;
            row[j] = best;
        }
    }
    long long answer = row[m];
    free(row);
    return answer;
}

static int first[1005], second[1005];

int main(void) {
    int n, m;
    long long f;
    if (scanf("%d %d %lld", &n, &m, &f) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &first[i]);
    for (int i = 0; i < m; i++) scanf("%d", &second[i]);
    printf("%lld\n", rework_cost(first, n, second, m, f));
    return 0;
}

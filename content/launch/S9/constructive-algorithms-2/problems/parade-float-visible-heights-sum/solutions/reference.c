#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the n heights into line and returns 1, or returns 0 when no line works. */
int float_line(int n, int m, long long k, int* line) {
    long long need = k - n;
    long long low = (long long)(m - 1) * m / 2;
    long long high = (long long)(m - 1) * (2LL * n - m) / 2;
    if (need < low || need > high) return 0;
    int* seen = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m - 1; i++) seen[i] = i + 1;
    long long extra = need - low;
    for (int i = m - 2; extra > 0; i--) {
        long long step = extra < n - m ? extra : n - m;
        seen[i] += (int)step;
        extra -= step;
    }
    seen[m - 1] = n;
    char* chosen = (char*)calloc(n + 1, 1);
    for (int i = 0; i < m; i++) chosen[seen[i]] = 1;
    int size = 0, lowH = 1;
    for (int i = 0; i < m; i++) {
        line[size++] = seen[i];
        for (; lowH < seen[i]; lowH++) {
            if (!chosen[lowH]) line[size++] = lowH;
        }
    }
    free(seen);
    free(chosen);
    return 1;
}

int main(void) {
    int n, m;
    long long k;
    if (scanf("%d %d %lld", &n, &m, &k) != 3) return 0;
    int* line = (int*)malloc(n * sizeof(int));
    if (!float_line(n, m, k, line)) {
        printf("-1\n");
    } else {
        for (int i = 0; i < n; i++) printf("%d%c", line[i], i + 1 < n ? ' ' : '\n');
    }
    free(line);
    return 0;
}

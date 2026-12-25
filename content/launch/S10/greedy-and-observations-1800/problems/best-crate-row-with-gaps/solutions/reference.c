#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the chosen grades into row and returns 1, or returns 0 if it is impossible. */
int best_row(int n, int k, long long g, const long long* a, long long* row) {
    if ((k - 1) * g + 1 > n) return 0;
    int* line = (int*)malloc(n * sizeof(int));
    int head = 0, size = 0;
    long long pushed = 0, low = 0;
    for (int t = 0; t < k; t++) {
        long long high = n - 1 - (k - 1 - t) * g;
        while (pushed <= high) {
            while (size > head && a[line[size - 1]] < a[pushed]) size--;
            line[size++] = (int)pushed;
            pushed++;
        }
        while (line[head] < low) head++;
        int at = line[head];
        row[t] = a[at];
        low = at + g;
    }
    free(line);
    return 1;
}

int main(void) {
    int n, k;
    long long g;
    if (scanf("%d %d %lld", &n, &k, &g) != 3) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    long long* row = (long long*)malloc(k * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    if (!best_row(n, k, g, a, row)) {
        puts("-1");
    } else {
        for (int i = 0; i < k; i++) printf("%lld%c", row[i], i + 1 < k ? ' ' : '\n');
    }
    return 0;
}

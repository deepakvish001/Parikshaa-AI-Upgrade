#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int cross_outs(const char* a, const char* b) {
    int n = strlen(a), m = strlen(b);
    int* row = (int*)calloc(m + 1, sizeof(int));
    for (int i = 1; i <= n; i++) {
        int diag = 0;
        for (int j = 1; j <= m; j++) {
            int up = row[j];
            if (a[i - 1] == b[j - 1]) row[j] = diag + 1;
            else if (row[j - 1] > row[j]) row[j] = row[j - 1];
            diag = up;
        }
    }
    int kept = row[m];
    free(row);
    return n + m - 2 * kept;
}

int main(void) {
    static char a[1600], b[1600];
    if (scanf("%1599s %1599s", a, b) != 2) return 0;
    printf("%d\n", cross_outs(a, b));
    return 0;
}

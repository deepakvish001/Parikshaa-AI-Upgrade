#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int fewest_strikes(const char* a, const char* b) {
    int n = strlen(a), m = strlen(b);
    static int row[2001];
    for (int i = 0; i < n; i++) {
        int diag = 0;
        for (int j = 0; j < m; j++) {
            int up = row[j + 1];
            row[j + 1] = a[i] == b[j] ? diag + 1 : (up > row[j] ? up : row[j]);
            diag = up;
        }
    }
    return n + m - 2 * row[m];
}

int main(void) {
    static char a[2002], b[2002];
    if (scanf("%2000s %2000s", a, b) != 2) return 0;
    printf("%d\n", fewest_strikes(a, b));
    return 0;
}

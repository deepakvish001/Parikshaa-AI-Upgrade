#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int cheapest_board(int K, const char* a, const char* b) {
    static int row[1001];
    int n = strlen(a), m = strlen(b);
    for (int j = 0; j <= m; j++) row[j] = j * K;
    for (int i = 1; i <= n; i++) {
        int diag = row[0];
        row[0] = i * K;
        for (int j = 0; j < m; j++) {
            int up = row[j + 1];
            int d = abs(a[i - 1] - b[j]);
            int turn = diag + (d < 26 - d ? d : 26 - d);
            int add = (up < row[j] ? up : row[j]) + K;
            row[j + 1] = turn < add ? turn : add;
            diag = up;
        }
    }
    return row[m];
}

int main(void) {
    static char a[1002], b[1002];
    int K;
    if (scanf("%d %1000s %1000s", &K, a, b) != 3) return 0;
    printf("%d\n", cheapest_board(K, a, b));
    return 0;
}

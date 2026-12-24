#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int best_shared(const int* price, const char* a, const char* b) {
    int n = strlen(a), m = strlen(b);
    int* row = (int*)calloc(m + 1, sizeof(int));
    for (int i = 1; i <= n; i++) {
        int diag = 0, value = price[a[i - 1] - 'a'];
        for (int j = 1; j <= m; j++) {
            int up = row[j];
            int top = up > row[j - 1] ? up : row[j - 1];
            if (a[i - 1] == b[j - 1] && diag + value > top) top = diag + value;
            row[j] = top;
            diag = up;
        }
    }
    int answer = row[m];
    free(row);
    return answer;
}

int main(void) {
    int price[26];
    for (int i = 0; i < 26; i++) {
        if (scanf("%d", &price[i]) != 1) return 0;
    }
    static char a[1600], b[1600];
    if (scanf("%1599s %1599s", a, b) != 2) return 0;
    printf("%d\n", best_shared(price, a, b));
    return 0;
}

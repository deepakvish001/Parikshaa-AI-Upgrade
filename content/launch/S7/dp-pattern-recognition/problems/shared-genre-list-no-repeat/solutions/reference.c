#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int longest_shared(const char* a, const char* b) {
    int n = strlen(a), m = strlen(b);
    static int first[701][5], second[701][5];
    int (*prev)[5] = first, (*cur)[5] = second;
    for (int i = 0; i < n; i++) {
        int g = a[i] - 'A';
        for (int j = 1; j <= m; j++) {
            for (int c = 0; c < 5; c++) cur[j][c] = prev[j][c] > cur[j - 1][c] ? prev[j][c] : cur[j - 1][c];
            if (a[i] == b[j - 1]) {
                int old = 0;
                for (int c = 0; c < 5; c++)
                    if (c != g && prev[j - 1][c] > old) old = prev[j - 1][c];
                if (old + 1 > cur[j][g]) cur[j][g] = old + 1;
            }
        }
        int (*swap)[5] = prev;
        prev = cur;
        cur = swap;
    }
    int best = 0;
    for (int c = 0; c < 5; c++)
        if (prev[m][c] > best) best = prev[m][c];
    return best;
}

int main(void) {
    static char a[705], b[705];
    if (scanf("%700s %700s", a, b) != 2) return 0;
    printf("%d\n", longest_shared(a, b));
    return 0;
}

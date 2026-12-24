#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* writes the answer for bead p into best[p] */
void through_each(const char* s, int* best) {
    static int inside[1205][1205], outside[1205][1205];
    int n = strlen(s);
    for (int i = n - 1; i >= 0; i--) {
        inside[i][i] = 1;
        for (int j = i + 1; j < n; j++) {
            if (s[i] == s[j]) inside[i][j] = (j > i + 1 ? inside[i + 1][j - 1] : 0) + 2;
            else inside[i][j] = inside[i + 1][j] > inside[i][j - 1] ? inside[i + 1][j] : inside[i][j - 1];
        }
    }
    for (int i = 1; i < n; i++) {
        for (int j = n - 2; j >= i; j--) {
            if (s[i - 1] == s[j + 1]) outside[i][j] = outside[i - 1][j + 1] + 1;
            else outside[i][j] = outside[i - 1][j] > outside[i][j + 1] ? outside[i - 1][j] : outside[i][j + 1];
        }
    }
    for (int p = 0; p < n; p++) best[p] = 2 * outside[p][p] + 1;
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (s[i] != s[j]) continue;
            int total = 2 * outside[i][j] + 2 + (j > i + 1 ? inside[i + 1][j - 1] : 0);
            if (total > best[i]) best[i] = total;
            if (total > best[j]) best[j] = total;
        }
    }
}

int main(void) {
    static char s[1300];
    static int best[1300];
    if (scanf("%1299s", s) != 1) return 0;
    through_each(s, best);
    int n = strlen(s);
    for (int i = 0; i < n; i++) printf("%s%d", i ? " " : "", best[i]);
    printf("\n");
    return 0;
}

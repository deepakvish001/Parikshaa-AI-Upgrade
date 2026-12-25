#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int can_retie(const char* s, const char* t) {
    static char ok[31][31][31];
    int n = strlen(s);
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) ok[1][i][j] = s[i] == t[j];
    for (int size = 2; size <= n; size++)
        for (int i = 0; i + size <= n; i++)
            for (int j = 0; j + size <= n; j++) {
                int res = 0;
                for (int k = 1; k < size && !res; k++) {
                    int rest = size - k;
                    res = (ok[k][i][j] && ok[rest][i + k][j + k]) || (ok[k][i][j + rest] && ok[rest][i + k][j]);
                }
                ok[size][i][j] = res;
            }
    return ok[n][0][0];
}

int main(void) {
    char s[40], t[40];
    if (scanf("%35s %35s", s, t) != 2) return 0;
    puts(can_retie(s, t) ? "YES" : "NO");
    return 0;
}

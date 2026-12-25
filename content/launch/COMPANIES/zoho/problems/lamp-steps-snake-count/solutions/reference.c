#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Write the picture into lines[0..n-1]; each line has room for 2n characters. */
void lamp_stairs(int n, int m, char lines[][600]) {
    int used = 0;
    for (int i = 1; i <= n; i++) {
        char* line = lines[i - 1];
        for (int j = 0; j < 2 * n - 1; j++) line[j] = '.';
        line[2 * n - 1] = '\0';
        for (int j = 0; j < i; j++) {
            int place = i % 2 == 1 ? j : i - 1 - j;
            line[n - i + 2 * place] = (char)('1' + used % m);
            used++;
        }
    }
}

static char lines[300][600];

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    lamp_stairs(n, m, lines);
    for (int i = 0; i < n; i++) puts(lines[i]);
    return 0;
}

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* table holds n rows of 0 and 1. Changes it into the smallest table. */
void smallest_table(int n, char table[][155]) {
    int came[155], line[155];
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (table[i][j] == '0') continue;
            for (int w = 0; w < n; w++) came[w] = -2;
            came[j] = -1;
            line[0] = j;
            int total = 1, last = -1;
            for (int head = 0; head < total; head++) {
                int v = line[head];
                if (v > j && table[v][i] == '1') {
                    last = v;
                    break;
                }
                for (int w = i + 1; w < n; w++) {
                    if (table[v][w] == '1' && came[w] == -2) {
                        came[w] = v;
                        line[total++] = w;
                    }
                }
            }
            if (last < 0) continue;
            table[i][j] = '0';
            table[j][i] = '1';
            int loser = i;
            while (last >= 0) {
                table[last][loser] = '0';
                table[loser][last] = '1';
                loser = last;
                last = came[last];
            }
        }
    }
}

static char table[155][155];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%154s", table[i]);
    smallest_table(n, table);
    for (int i = 0; i < n; i++) puts(table[i]);
    return 0;
}

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int wet_days(int g[][100], int r, int c) {
    int days = 0;
    for (int j = 0; j < c; j++) {
        int everywhere = 1;
        for (int i = 0; i < r; i++) {
            if (g[i][j] == 0) everywhere = 0;
        }
        days += everywhere;
    }
    return days;
}

int main(void) {
    int r, c;
    static int g[100][100];
    if (scanf("%d %d", &r, &c) != 2) return 0;
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++) scanf("%d", &g[i][j]);
    printf("%d\n", wet_days(g, r, c));
    return 0;
}

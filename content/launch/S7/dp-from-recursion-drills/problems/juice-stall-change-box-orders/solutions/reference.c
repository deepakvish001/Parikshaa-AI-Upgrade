#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int queue_ways(int a, int b, int c, int m) {
    static int row[1600];
    for (int i = 0; i <= a; i++) {
        int left = 0;
        for (int j = 0; j <= b; j++) {
            int box = c + i - j, value = 0;
            if (box >= 0 && box <= m) value = (i == 0 && j == 0) ? 1 : (row[j] + left) % 1000000007;
            row[j] = left = value;
        }
    }
    return row[b];
}

int main(void) {
    int a, b, c, m;
    if (scanf("%d %d %d %d", &a, &b, &c, &m) != 4) return 0;
    printf("%d\n", queue_ways(a, b, c, m));
    return 0;
}

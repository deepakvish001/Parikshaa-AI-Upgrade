#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int best_joy(int (*joy)[3], int n) {
    int a = 0, b = 0, c = 0;
    for (int i = 0; i < n; i++) {
        int x = joy[i][0] + (b > c ? b : c);
        int y = joy[i][1] + (a > c ? a : c);
        int z = joy[i][2] + (a > b ? a : b);
        a = x;
        b = y;
        c = z;
    }
    int best = a > b ? a : b;
    return best > c ? best : c;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int (*joy)[3] = malloc(n * sizeof(*joy));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &joy[i][0], &joy[i][1], &joy[i][2]);
    printf("%d\n", best_joy(joy, n));
    free(joy);
    return 0;
}

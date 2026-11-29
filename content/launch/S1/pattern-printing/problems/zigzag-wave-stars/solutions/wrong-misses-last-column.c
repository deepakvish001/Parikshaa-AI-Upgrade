#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int r = 1; r <= 3; r++) {
        int last = 0;
        for (int j = 1; j < n; j++) {          /* j < n instead of j <= n: column n is never checked */
            int w;
            if (j % 4 == 2) w = 1;
            else if (j % 4 == 0) w = 3;
            else w = 2;
            if (w == r) last = j;
        }
        for (int j = 1; j <= last; j++) {
            int w;
            if (j % 4 == 2) w = 1;
            else if (j % 4 == 0) w = 3;
            else w = 2;
            putchar(w == r ? '*' : ' ');
        }
        putchar('\n');
    }
    return 0;
}

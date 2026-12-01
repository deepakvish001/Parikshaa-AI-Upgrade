#include <stdio.h>

/* Print NO, or YES and the string on the next line. */
void solve(int x, int y) {
    /* TODO: a string of x 'a' and y 'b' with no 2 equal neighbours, or NO */
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int x, y;
        if (scanf("%d %d", &x, &y) != 2) return 0;
        solve(x, y);
    }
    return 0;
}

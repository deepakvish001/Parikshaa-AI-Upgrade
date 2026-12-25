#include <stdio.h>

void printed(int a, int b, int c, int out[5]) {
    out[0] = 100 - (a + b);
    out[1] = (a + b) * (a + b);
    out[2] = (a + b) / 2;
    out[3] = (a + b) * c;
    out[4] = 10 + (a > b ? a : b);
}

int main(void) {
    int a, b, c, out[5];
    if (scanf("%d %d %d", &a, &b, &c) != 3) return 0;
    printed(a, b, c, out);
    printf("%d %d %d %d %d\n", out[0], out[1], out[2], out[3], out[4]);
    return 0;
}

#include <stdio.h>

// TODO: fill out[0..4] with what the machine prints
void printed(int a, int b, int c, int out[5]) {
    for (int i = 0; i < 5; i++) out[i] = 0;
}

int main(void) {
    int a, b, c, out[5];
    if (scanf("%d %d %d", &a, &b, &c) != 3) return 0;
    printed(a, b, c, out);
    printf("%d %d %d %d %d\n", out[0], out[1], out[2], out[3], out[4]);
    return 0;
}

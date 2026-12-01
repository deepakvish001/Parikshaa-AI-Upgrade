#include <stdio.h>

int main(void) {
    int a;
    if (scanf("%d", &a) != 1) return 0;
    int n500 = a / 500;
    int r1 = a % 500;
    int n200 = r1 / 200;
    int r2 = r1 % 200;
    int n100 = r2 / 100;
    int left = r2 % 100;
    printf("%d %d %d %d\n", n500, n200, n100, left);
    return 0;
}

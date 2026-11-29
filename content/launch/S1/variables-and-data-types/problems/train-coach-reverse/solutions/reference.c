#include <stdio.h>

int main(void) {
    int a, b, c, d, temp;
    if (scanf("%d %d %d %d", &a, &b, &c, &d) != 4) return 0;
    temp = a;
    a = d;
    d = temp;
    temp = b;
    b = c;
    c = temp;
    printf("%d %d %d %d\n", a, b, c, d);
    return 0;
}

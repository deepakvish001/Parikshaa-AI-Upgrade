#include <stdio.h>

int main(void) {
    int a, b, c;
    if (scanf("%d %d %d", &a, &b, &c) != 3) return 0;
    int total = a + b + c;
    double avg = total / 3.0;     /* 3.0 is a double, so this is a double division */
    printf("%.2f\n", avg);
    return 0;
}

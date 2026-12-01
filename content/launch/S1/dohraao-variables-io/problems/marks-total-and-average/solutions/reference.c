#include <stdio.h>

int main(void) {
    int m1, m2, m3, m4, m5;
    if (scanf("%d %d %d %d %d", &m1, &m2, &m3, &m4, &m5) != 5) return 0;
    int total = m1 + m2 + m3 + m4 + m5;
    double avg = total / 5.0;     /* 5.0 is a double, so the division keeps the decimals */
    printf("%d\n%.2f\n", total, avg);
    return 0;
}

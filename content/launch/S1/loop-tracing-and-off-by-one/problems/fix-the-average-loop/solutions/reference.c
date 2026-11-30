#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int total = 0;
    for (int i = 1; i <= n; i++) {                  /* fix 1: <= n, so all n marks are read */
        int mark;
        if (scanf("%d", &mark) != 1) return 0;
        total += mark;
    }
    double average = (double) total / n;            /* fix 2: cast first, keep the decimal part */
    printf("%.2f\n", average);
    return 0;
}

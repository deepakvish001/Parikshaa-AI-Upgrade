#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;   /* the number of students is already read */

    /* this runs, but gives a Wrong Answer: there are 2 bugs, find and fix both */
    int total = 0;
    for (int i = 1; i < n; i++) {
        int mark;
        if (scanf("%d", &mark) != 1) return 0;
        total += mark;
    }
    double average = total / n;
    printf("%.2f\n", average);

    return 0;
}

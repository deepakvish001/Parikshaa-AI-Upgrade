#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int total = 0;
    for (int i = 1; i <= n; i++) {
        int m;
        if (scanf("%d", &m) != 1) return 0;
        total += m;
    }
    double avg = (double) total / n;   /* cast first, so the division keeps the fraction */
    printf("%.2f\n", avg);
    return 0;
}

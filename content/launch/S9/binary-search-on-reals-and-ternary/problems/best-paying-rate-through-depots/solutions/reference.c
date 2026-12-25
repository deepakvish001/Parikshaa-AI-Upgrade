#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the largest total pay divided by total minutes. */
double best_rate(const int* pay, const int* minutes, int n, int hop) {
    double low = 0, high = 0;
    for (int i = 0; i < n; i++)
        if ((double)pay[i] / minutes[i] > high) high = (double)pay[i] / minutes[i];
    double* total = (double*)malloc(n * sizeof(double));
    int* window = (int*)malloc(n * sizeof(int));
    for (int it = 0; it < 50; it++) {
        double rate = (low + high) / 2;
        total[0] = pay[0] - rate * minutes[0];
        int head = 0, tail = 1;
        window[0] = 0;
        for (int i = 1; i < n; i++) {
            if (window[head] < i - hop) head++;
            total[i] = total[window[head]] + pay[i] - rate * minutes[i];
            while (tail > head && total[window[tail - 1]] <= total[i]) tail--;
            window[tail++] = i;
        }
        if (total[n - 1] >= 0) low = rate;
        else high = rate;
    }
    free(total);
    free(window);
    return low;
}

int main(void) {
    int n, hop;
    if (scanf("%d %d", &n, &hop) != 2) return 0;
    int* pay = (int*)malloc(n * sizeof(int));
    int* minutes = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &pay[i]);
    for (int i = 0; i < n; i++) scanf("%d", &minutes[i]);
    printf("%.9f\n", best_rate(pay, minutes, n, hop));
    free(pay);
    free(minutes);
    return 0;
}

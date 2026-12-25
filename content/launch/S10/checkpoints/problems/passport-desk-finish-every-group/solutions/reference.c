#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* arrive[i] and need[i] describe traveller i. Return the sum modulo 1000000007. */
long long finish_sum(int n, const int* arrive, const int* need) {
    const long long M = 1000000007LL;
    long long* values = (long long*)malloc(n * sizeof(long long));
    long long* widths = (long long*)malloc(n * sizeof(long long));
    int top = 0;
    long long done = 0, best_sum = 0, total = 0;
    for (int r = 0; r < n; r++) {
        long long value = arrive[r] - done;
        done += need[r];
        long long width = 1;
        while (top > 0 && values[top - 1] <= value) {
            top--;
            best_sum -= values[top] * widths[top];
            width += widths[top];
        }
        values[top] = value;
        widths[top++] = width;
        best_sum += value * width;
        total = (total + (best_sum + done * (r + 1)) % M) % M;
    }
    free(values);
    free(widths);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* arrive = (int*)malloc(n * sizeof(int));
    int* need = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &arrive[i], &need[i]);
    printf("%lld\n", finish_sum(n, arrive, need));
    free(arrive);
    free(need);
    return 0;
}

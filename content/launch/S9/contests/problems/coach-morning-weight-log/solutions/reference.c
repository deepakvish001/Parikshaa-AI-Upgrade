#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the register into log and returns its length, 0 if none exists. */
int weight_log(int n, int a, int b, int lo, int hi, int* log) {
    int spare = n - 1 - abs(a - b);
    if (spare < 0 || spare % 2 != 0 || (spare > 0 && lo == hi)) return 0;
    int len = 0;
    log[len++] = a;
    int step = b > a ? 1 : -1;
    while (log[len - 1] != b) {
        log[len] = log[len - 1] + step;
        len++;
    }
    int other = b < hi ? b + 1 : b - 1;
    for (int k = 0; k < spare / 2; k++) {
        log[len++] = other;
        log[len++] = b;
    }
    return len;
}

int main(void) {
    int n, a, b, lo, hi;
    if (scanf("%d %d %d %d %d", &n, &a, &b, &lo, &hi) != 5) return 0;
    int* log = (int*)malloc(n * sizeof(int));
    int len = weight_log(n, a, b, lo, hi, log);
    if (len == 0) printf("-1");
    for (int i = 0; i < len; i++) printf("%d ", log[i]);
    printf("\n");
    free(log);
    return 0;
}

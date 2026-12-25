#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Write into result[i] the total refund for a purchase on day i. */
void refunds(int n, int k, const int* price, int* result) {
    int* last = (int*)malloc(n * sizeof(int));
    int* st = (int*)malloc(n * sizeof(int));
    int top = 0;
    for (int i = n - 1; i >= 0; i--) {
        while (top > 0 && price[st[top - 1]] >= price[i]) top--;
        last[i] = price[i];
        if (top > 0 && st[top - 1] - i <= k) last[i] = last[st[top - 1]];
        result[i] = price[i] - last[i];
        st[top++] = i;
    }
    free(last);
    free(st);
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* price = (int*)malloc(n * sizeof(int));
    int* result = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &price[i]);
    refunds(n, k, price, result);
    for (int i = 0; i < n; i++) printf("%d ", result[i]);
    printf("\n");
    free(price);
    free(result);
    return 0;
}

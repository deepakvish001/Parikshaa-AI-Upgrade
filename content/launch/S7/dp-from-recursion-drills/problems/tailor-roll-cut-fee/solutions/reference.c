#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* price[size - 1] is the price of a piece of size metres. */
int best_cloth(int n, int k, int f, const int* price) {
    int* best = (int*)calloc(n + 1, sizeof(int));
    for (int x = 1; x <= n; x++) {
        int top = x <= k ? price[x - 1] : -1000000000;
        for (int len = 1; len <= k && len < x; len++) {
            int value = price[len - 1] - f + best[x - len];
            if (value > top) top = value;
        }
        best[x] = top;
    }
    int answer = best[n];
    free(best);
    return answer;
}

int main(void) {
    int n, k, f;
    if (scanf("%d %d %d", &n, &k, &f) != 3) return 0;
    int* price = (int*)malloc(sizeof(int) * k);
    for (int i = 0; i < k; i++) scanf("%d", &price[i]);
    printf("%d\n", best_cloth(n, k, f, price));
    free(price);
    return 0;
}

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* v holds the coupon values. Returns how many bills exactly one set can pay. */
int clear_bills(int n, const int* v) {
    int sum = 0;
    for (int i = 0; i < n; i++) sum += v[i];
    int* ways = (int*)calloc(sum + 1, sizeof(int));
    ways[0] = 1;
    int top = 0;
    for (int i = 0; i < n; i++) {
        int c = v[i];
        top += c;
        for (int s = top; s >= c; s--) {
            int k = ways[s] + ways[s - c];
            ways[s] = k > 2 ? 2 : k;
        }
    }
    int clear = 0;
    for (int s = 1; s <= sum; s++)
        if (ways[s] == 1) clear++;
    free(ways);
    return clear;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int v[100];
    for (int i = 0; i < n; i++) scanf("%d", &v[i]);
    printf("%d\n", clear_bills(n, v));
    return 0;
}

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the number of homes served and writes the drums left. */
int homes_served(int n, const int* val, const int* left, const int* right, long long w, long long* rest) {
    int* stack = (int*)malloc(n * sizeof(int));
    int top = 0, node = 1, served = 0;
    while (top > 0 || node) {
        while (node) {
            stack[top++] = node;
            node = left[node];
        }
        node = stack[--top];
        if (val[node] > w) break;
        w -= val[node];
        served++;
        node = right[node];
    }
    free(stack);
    *rest = w;
    return served;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* val = (int*)calloc(n + 1, sizeof(int));
    int* left = (int*)calloc(n + 1, sizeof(int));
    int* right = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d %d %d", &val[i], &left[i], &right[i]);
    long long w, rest;
    if (scanf("%lld", &w) != 1) return 0;
    int served = homes_served(n, val, left, right, w, &rest);
    printf("%d %lld\n", served, rest);
    return 0;
}

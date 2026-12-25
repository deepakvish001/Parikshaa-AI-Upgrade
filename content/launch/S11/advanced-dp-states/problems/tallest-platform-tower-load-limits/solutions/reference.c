#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* weight w[i], load limit c[i], height h[i]. Returns the greatest tower height. */
int tallest_stack(int n, const int* w, const int* c, const int* h) {
    int order[200];
    for (int i = 0; i < n; i++) {
        int j = i;
        while (j > 0 && (long long)w[i] + c[i] < (long long)w[order[j - 1]] + c[order[j - 1]]) {
            order[j] = order[j - 1];
            j--;
        }
        order[j] = i;
    }
    static long long light[10001];
    long long big = 1LL << 60;
    int total = 0, reach = 0;
    for (int i = 0; i < n; i++) total += h[i];
    for (int x = 0; x <= total; x++) light[x] = big;
    light[0] = 0;
    for (int k = 0; k < n; k++) {
        int i = order[k];
        for (int height = reach; height >= 0; height--) {
            long long v = light[height];
            if (v <= c[i] && v + w[i] < light[height + h[i]]) light[height + h[i]] = v + w[i];
        }
        reach += h[i];
    }
    while (light[total] == big) total--;
    return total;
}

int main(void) {
    int n, w[200], c[200], h[200];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d %d", &w[i], &c[i], &h[i]);
    printf("%d\n", tallest_stack(n, w, c, h));
    return 0;
}

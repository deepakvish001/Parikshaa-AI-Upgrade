#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int see_stage(int n, int p, int s, const int* h) {
    int tallest = 0, seen = 0;
    for (int i = 0; i < n; i++) {
        int height = h[i] + (i >= n - p ? s : 0);
        if (height > tallest) {
            seen++;
            tallest = height;
        }
    }
    return seen;
}

int main(void) {
    int n, p, s;
    if (scanf("%d %d %d", &n, &p, &s) != 3) return 0;
    int* h = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    printf("%d\n", see_stage(n, p, s, h));
    free(h);
    return 0;
}

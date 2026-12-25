#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* v[0..n-1] are the reports. Fills height and returns 1, or returns 0 if impossible. */
int mast_heights(int n, const int* v, int* height) {
    if (v[n - 1] != 0) return 0;
    for (int i = 0; i + 1 < n; i++)
        if (v[i] < 1 || v[i] > v[i + 1] + 1) return 0;
    for (int i = 0; i < n; i++) height[i] = 1;
    int* pile = malloc(n * sizeof(int));
    int size = 0;
    for (int i = n - 1; i > 0; i--) {
        int hidden = size + 1 - v[i - 1];
        while (hidden-- > 0) {
            int low = height[pile[--size]];
            if (low > height[i]) height[i] = low;
            if (size > 0 && height[pile[size - 1]] <= low) height[pile[size - 1]] = low + 1;
        }
        pile[size++] = i;
    }
    while (size > 0) {
        int low = height[pile[--size]];
        if (size > 0 && height[pile[size - 1]] <= low) height[pile[size - 1]] = low + 1;
    }
    free(pile);
    return 1;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* v = malloc(n * sizeof(int));
    int* height = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &v[i]);
    if (!mast_heights(n, v, height)) printf("-1");
    else
        for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", height[i]);
    printf("\n");
    free(v);
    free(height);
    return 0;
}

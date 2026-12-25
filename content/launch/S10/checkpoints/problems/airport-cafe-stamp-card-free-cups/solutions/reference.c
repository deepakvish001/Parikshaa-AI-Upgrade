#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* t holds the n visit days in order. Return how many cups are free. */
int free_cups(int n, const int* t, int k, int d) {
    int free_count = 0, opened = 0, stamps = 0;
    for (int i = 0; i < n; i++) {
        if (stamps > 0 && t[i] - opened >= d) stamps = 0;
        if (stamps == k) {
            free_count++;
            stamps = 0;
        } else {
            if (stamps == 0) opened = t[i];
            stamps++;
        }
    }
    return free_count;
}

int main(void) {
    int n, k, d;
    if (scanf("%d %d %d", &n, &k, &d) != 3) return 0;
    int* t = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &t[i]);
    printf("%d\n", free_cups(n, t, k, d));
    free(t);
    return 0;
}

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

void best_without(int n, int W, const int* width, const int* fee, int* out) {
    int cols = W + 1;
    int* before = (int*)calloc((size_t)(n + 1) * cols, sizeof(int));
    int* after = (int*)calloc(cols, sizeof(int));
    for (int i = 0; i < n; i++) {
        int* old = before + (size_t)i * cols;
        int* now = old + cols;
        for (int c = 0; c <= W; c++) {
            now[c] = old[c];
            if (c >= width[i] && old[c - width[i]] + fee[i] > now[c]) now[c] = old[c - width[i]] + fee[i];
        }
    }
    for (int i = n - 1; i >= 0; i--) {
        int* old = before + (size_t)i * cols;
        int top = 0;
        for (int c = 0; c <= W; c++)
            if (old[c] + after[W - c] > top) top = old[c] + after[W - c];
        out[i] = top;
        for (int c = W; c >= width[i]; c--)
            if (after[c - width[i]] + fee[i] > after[c]) after[c] = after[c - width[i]] + fee[i];
    }
    free(before);
    free(after);
}

int main(void) {
    int n, W, width[1000], fee[1000], out[1000];
    if (scanf("%d %d", &n, &W) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d", &width[i], &fee[i]);
    best_without(n, W, width, fee, out);
    for (int i = 0; i < n; i++) printf("%d ", out[i]);
    printf("\n");
    return 0;
}

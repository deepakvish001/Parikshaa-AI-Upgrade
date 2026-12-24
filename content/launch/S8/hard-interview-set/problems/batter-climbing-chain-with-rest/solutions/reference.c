#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int longest_climb(const int* score, int n, int G, int D) {
    int size = 1, top = 0;
    for (int i = 0; i < n; i++)
        if (score[i] > top) top = score[i];
    while (size <= top) size *= 2;
    int* tree = (int*)calloc(2 * size, sizeof(int));
    int* best = (int*)malloc(n * sizeof(int));
    int longest = 0;
    for (int i = 0; i < n; i++) {
        if (i >= G)
            for (int at = size + score[i - G]; at && tree[at] < best[i - G]; at /= 2) tree[at] = best[i - G];
        int found = 0;
        int lo = size + (score[i] > D ? score[i] - D : 0), hi = size + score[i];
        for (; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) {
                if (tree[lo] > found) found = tree[lo];
                lo++;
            }
            if (hi & 1) {
                hi--;
                if (tree[hi] > found) found = tree[hi];
            }
        }
        best[i] = found + 1;
        if (best[i] > longest) longest = best[i];
    }
    free(tree);
    free(best);
    return longest;
}

int main(void) {
    int n, G, D;
    if (scanf("%d %d %d", &n, &G, &D) != 3) return 0;
    int* score = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &score[i]);
    printf("%d\n", longest_climb(score, n, G, D));
    free(score);
    return 0;
}

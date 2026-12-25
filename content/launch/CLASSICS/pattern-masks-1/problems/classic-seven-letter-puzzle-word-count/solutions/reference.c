#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int compare_masks(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}

/* how many of the sorted masks are below x */
static int below(const int* sorted, int n, int x) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (sorted[mid] < x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}
/* Write into result[i] the number of words that fit puzzles[i]. */
void count_words(int w, char words[][21], int p, char puzzles[][8], int* result) {
    int* masks = (int*)malloc(w * sizeof(int));
    for (int i = 0; i < w; i++) {
        int mask = 0;
        for (int j = 0; words[i][j]; j++) mask |= 1 << (words[i][j] - 'a');
        masks[i] = mask;
    }
    qsort(masks, w, sizeof(int), compare_masks);
    for (int q = 0; q < p; q++) {
        int first = 1 << (puzzles[q][0] - 'a'), others = 0;
        for (int i = 1; i < 7; i++) others |= 1 << (puzzles[q][i] - 'a');
        int fit = 0;
        for (int sub = others;; sub = (sub - 1) & others) {
            fit += below(masks, w, (sub | first) + 1) - below(masks, w, sub | first);
            if (sub == 0) break;
        }
        result[q] = fit;
    }
    free(masks);
}

int main(void) {
    int w, p;
    if (scanf("%d %d", &w, &p) != 2) return 0;
    char (*words)[21] = malloc((size_t)w * 21);
    char (*puzzles)[8] = malloc((size_t)p * 8);
    int* result = (int*)malloc(p * sizeof(int));
    for (int i = 0; i < w; i++) scanf("%20s", words[i]);
    for (int i = 0; i < p; i++) scanf("%7s", puzzles[i]);
    count_words(w, words, p, puzzles, result);
    for (int i = 0; i < p; i++) printf("%s%d", i ? " " : "", result[i]);
    printf("\n");
    free(words);
    free(puzzles);
    free(result);
    return 0;
}

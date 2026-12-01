#include <stdio.h>
#include <stdlib.h>

/* The usual merge of two sorted lists a (size na) and b (size nb) into out. It writes na + nb numbers. */
void merge_two(const int *a, int na, const int *b, int nb, int *out) {
    int i = 0, j = 0, w = 0;
    while (i < na && j < nb) {
        if (a[i] <= b[j]) out[w++] = a[i++];
        else out[w++] = b[j++];
    }
    while (i < na) out[w++] = a[i++];
    while (j < nb) out[w++] = b[j++];
}

/* Merge in rounds: pairs (1, 2), (3, 4), ... ; an odd last list waits, at the end, for free.
   lists[t] has size[t] numbers. At the end lists[0] is the sorted list. Returns the moves. */
long long merge_rounds(int **lists, int *size, int k) {
    long long moves = 0;
    while (k > 1) {
        int m = 0;
        for (int t = 0; t + 1 < k; t += 2) {
            int *out = malloc(sizeof(int) * (size[t] + size[t + 1] + 1));
            merge_two(lists[t], size[t], lists[t + 1], size[t + 1], out);
            moves += size[t] + size[t + 1];
            free(lists[t]);
            free(lists[t + 1]);
            size[m] = size[t] + size[t + 1];
            lists[m++] = out;
        }
        if (k % 2 == 1) {
            size[m] = size[k - 1];
            lists[m++] = lists[k - 1];
        }
        k = m;
    }
    return moves;
}

int main(void) {
    int k;
    if (scanf("%d", &k) != 1) return 0;
    int **lists = malloc(sizeof(int *) * k);
    int *size = malloc(sizeof(int) * k);
    for (int t = 0; t < k; t++) {
        scanf("%d", &size[t]);
        lists[t] = malloc(sizeof(int) * (size[t] + 1));
        for (int x = 0; x < size[t]; x++) scanf("%d", &lists[t][x]);
    }
    long long moves = merge_rounds(lists, size, k);
    for (int p = 0; p < size[0]; p++) printf(p ? " %d" : "%d", lists[0][p]);
    printf("\n%lld\n", moves);
    return 0;
}

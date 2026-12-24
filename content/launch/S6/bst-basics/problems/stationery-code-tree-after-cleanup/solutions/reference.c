#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes kept, top code and levels into answer. */
void clean_up(int n, const int* val, const int* left, const int* right, int lo, int hi, int* answer) {
    int kept = 0, top = -1, levels = 0, size = 1;
    int* nodes = (int*)malloc((n + 1) * sizeof(int));
    int* counts = (int*)malloc((n + 1) * sizeof(int));
    nodes[0] = 1;
    counts[0] = 0;
    while (size > 0) {
        size--;
        int node = nodes[size], above = counts[size];
        if (lo <= val[node] && val[node] <= hi) {
            kept++;
            if (above == 0) top = val[node];
            above++;
            if (above > levels) levels = above;
        }
        if (left[node]) {
            nodes[size] = left[node];
            counts[size++] = above;
        }
        if (right[node]) {
            nodes[size] = right[node];
            counts[size++] = above;
        }
    }
    answer[0] = kept;
    answer[1] = top;
    answer[2] = levels;
    free(nodes);
    free(counts);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* val = (int*)calloc(n + 1, sizeof(int));
    int* left = (int*)calloc(n + 1, sizeof(int));
    int* right = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d %d %d", &val[i], &left[i], &right[i]);
    int lo, hi, answer[3];
    if (scanf("%d %d", &lo, &hi) != 2) return 0;
    clean_up(n, val, left, right, lo, hi, answer);
    printf("%d %d %d\n", answer[0], answer[1], answer[2]);
    return 0;
}

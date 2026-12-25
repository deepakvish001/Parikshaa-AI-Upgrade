#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const int* key_b;

static int by_right_end(const void* x, const void* y) {
    return key_b[*(const int*)y] - key_b[*(const int*)x];
}

static void side(int n, const int* a, const int* b, long long* cross) {
    int* tree = (int*)calloc(1000001, sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) order[i] = i;
    key_b = b;
    qsort(order, n, sizeof(int), by_right_end);
    for (int start = 0, stop = 0; start < n; start = stop) {
        while (stop < n && b[order[stop]] == b[order[start]]) stop++;
        for (int k = start; k < stop; k++) {
            int i = order[k], inside = 0;
            for (int j = b[i] - 1; j; j &= j - 1) inside += tree[j];
            for (int j = a[i]; j; j &= j - 1) inside -= tree[j];
            cross[i] += inside;
        }
        for (int k = start; k < stop; k++)
            for (int j = a[order[k]]; j <= 1000000; j += j & -j) tree[j]++;
    }
    free(tree);
    free(order);
}

/* Cable i joins a[i] < b[i]. Write the cable, its crossings and the remaining pairs in answer[0..2]. */
void worst_cable(int n, const int* a, const int* b, long long* answer) {
    /* TODO: your code here */
    answer[0] = answer[1] = answer[2] = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* rows holds n strings of 0 and 1. Prints the lines of the tree, root level first. */
void four_way(char** rows, int n) {
    char* layers[10];
    int sides[10];
    int count = 1;
    int side = n;
    layers[0] = (char*)malloc((size_t)n * n);
    sides[0] = n;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) layers[0][i * n + j] = rows[i][j];
    while (side > 1) {
        char* below = layers[count - 1];
        int wide = side;
        side /= 2;
        char* above = (char*)malloc((size_t)side * side);
        for (int i = 0; i < side; i++)
            for (int j = 0; j < side; j++) {
                int p = 2 * i * wide + 2 * j;
                char a = below[p];
                int same = a == below[p + 1] && a == below[p + wide] && a == below[p + wide + 1];
                above[i * side + j] = same ? a : '*';
            }
        layers[count] = above;
        sides[count] = side;
        count++;
    }
    int* nodes = (int*)malloc(sizeof(int) * (size_t)n * n);
    int* later = (int*)malloc(sizeof(int) * (size_t)n * n);
    int size = 1;
    int depth = count - 1;
    nodes[0] = 0;
    while (size > 0) {
        int added = 0;
        int wide = sides[depth];
        for (int k = 0; k < size; k++) {
            int at = nodes[k];
            char v = layers[depth][at];
            putchar(v);
            if (v == '*') {
                int i = at / wide, j = at % wide;
                int child = 2 * i * 2 * wide + 2 * j;
                later[added++] = child;
                later[added++] = child + 1;
                later[added++] = child + 2 * wide;
                later[added++] = child + 2 * wide + 1;
            }
        }
        putchar('\n');
        int* swap = nodes;
        nodes = later;
        later = swap;
        size = added;
        depth--;
    }
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char** rows = (char**)malloc(sizeof(char*) * n);
    for (int i = 0; i < n; i++) {
        rows[i] = (char*)malloc(n + 1);
        if (scanf("%256s", rows[i]) != 1) return 0;
    }
    four_way(rows, n);
    return 0;
}

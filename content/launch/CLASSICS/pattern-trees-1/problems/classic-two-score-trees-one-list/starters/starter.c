#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int push_left(int* path, int size, const int* left, int u) {
    while (u) {
        path[size++] = u;
        u = left[u];
    }
    return size;
}

/* Trees of n and m nodes; index 0 is unused and node 1 is the root. Write all n + m keys to out[] in order. */
void merged_scores(const int* key1, const int* left1, const int* right1, int n,
                   const int* key2, const int* left2, const int* right2, int m, int* out) {
    /* TODO: your code here */
}

static void build(const int* key, int n, int* left, int* right) {
    int* path = (int*)malloc((n + 1) * sizeof(int));
    int size = 0;
    for (int i = 1; i <= n; i++) {
        if (size > 0) {
            if (key[i] < key[path[size - 1]]) {
                left[path[size - 1]] = i;
            } else {
                int above = path[--size];
                while (size > 0 && key[path[size - 1]] < key[i]) above = path[--size];
                right[above] = i;
            }
        }
        path[size++] = i;
    }
    free(path);
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}

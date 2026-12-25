#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void walk(int post, int need, const int* val, const int* left, const int* right,
                 int* path, int depth, int* flat, int* used, int* len, int* found) {
    path[depth++] = val[post];
    need -= val[post];
    if (!left[post] && !right[post]) {
        if (need == 0) {
            for (int i = 0; i < depth; i++) flat[(*used)++] = path[i];
            len[(*found)++] = depth;
        }
    } else {
        if (left[post]) walk(left[post], need, val, left, right, path, depth, flat, used, len, found);
        if (right[post]) walk(right[post], need, val, left, right, path, depth, flat, used, len, found);
    }
}

/* Writes the points of all walks into flat and their lengths into len. Returns the number of walks. */
int path_sum(int n, const int* val, const int* left, const int* right, int target, int* flat, int* len) {
    int* path = (int*)malloc((n + 1) * sizeof(int));
    int used = 0, found = 0;
    walk(1, target, val, left, right, path, 0, flat, &used, len, &found);
    free(path);
    return found;
}

int main(void) {
    int n, target;
    if (scanf("%d %d", &n, &target) != 2) return 0;
    int* val = (int*)calloc(n + 1, sizeof(int));
    int* left = (int*)calloc(n + 1, sizeof(int));
    int* right = (int*)calloc(n + 1, sizeof(int));
    int* len = (int*)calloc(n + 1, sizeof(int));
    int* flat = (int*)malloc(100005 * sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &val[i]);
    for (int i = 1; i <= n; i++) scanf("%d %d", &left[i], &right[i]);
    int found = path_sum(n, val, left, right, target, flat, len);
    printf("%d\n", found);
    int at = 0;
    for (int w = 0; w < found; w++) {
        for (int i = 0; i < len[w]; i++) printf(i ? " %d" : "%d", flat[at++]);
        printf("\n");
    }
    return 0;
}

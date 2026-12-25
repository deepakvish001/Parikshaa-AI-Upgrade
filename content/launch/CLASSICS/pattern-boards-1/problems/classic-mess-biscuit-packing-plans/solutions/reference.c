#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void go(int rest, int low, int* path, int depth, int* flat, int* used, int* count) {
    for (int f = low; f <= rest / f; f++) {
        if (rest % f) continue;
        path[depth] = f;
        go(rest / f, f, path, depth + 1, flat, used, count);
        flat[(*used)++] = depth + 2;
        for (int i = 0; i <= depth; i++) flat[(*used)++] = path[i];
        flat[(*used)++] = rest / f;
        (*count)++;
    }
}

/* For every plan write its length and then its numbers into flat. Return the number of plans. */
int factor_ways(int n, int* flat) {
    int path[40];
    int used = 0, count = 0;
    go(n, 2, path, 0, flat, &used, &count);
    return count;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* flat = (int*)malloc(sizeof(int) * 700000);
    int count = factor_ways(n, flat);
    printf("%d\n", count);
    int at = 0;
    for (int w = 0; w < count; w++) {
        int length = flat[at++];
        for (int i = 0; i < length; i++) printf("%s%d", i ? " " : "", flat[at++]);
        printf("\n");
    }
    free(flat);
    return 0;
}

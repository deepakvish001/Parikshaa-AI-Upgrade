#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* parent[v] for v = 2..n, size[v] for v = 1..n. Returns the folder and writes the difference. */
int best_folder(int n, const int* parent, const int* size, long long* difference) {
    long long* under = (long long*)calloc(n + 1, sizeof(long long));
    for (int v = 1; v <= n; v++) under[v] = size[v];
    for (int v = n; v >= 2; v--) under[parent[v]] += under[v];
    long long total = under[1];
    int folder = 2;
    *difference = llabs(total - 2 * under[2]);
    for (int v = 3; v <= n; v++) {
        long long gap = llabs(total - 2 * under[v]);
        if (gap < *difference) {
            *difference = gap;
            folder = v;
        }
    }
    free(under);
    return folder;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* size = (int*)calloc(n + 1, sizeof(int));
    for (int v = 2; v <= n; v++) scanf("%d", &parent[v]);
    for (int v = 1; v <= n; v++) scanf("%d", &size[v]);
    long long difference;
    int folder = best_folder(n, parent, size, &difference);
    printf("%d %lld\n", folder, difference);
    free(parent);
    free(size);
    return 0;
}

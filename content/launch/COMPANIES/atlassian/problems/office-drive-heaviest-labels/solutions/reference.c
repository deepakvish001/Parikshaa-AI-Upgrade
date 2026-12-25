#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char name[24];
    long long size;
    int files;
} Group;

static int by_name(const void* a, const void* b) {
    return strcmp(((const Group*)a)->name, ((const Group*)b)->name);
}

static int by_rank(const void* a, const void* b) {
    const Group* x = a;
    const Group* y = b;
    if (x->size != y->size) return x->size > y->size ? -1 : 1;
    if (x->files != y->files) return x->files - y->files;
    return strcmp(x->name, y->name);
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    Group* g = (Group*)calloc(3 * n + 1, sizeof(Group));
    int m = 0;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        long long size;
        char label[24];
        if (scanf("%lld %23s", &size, label) != 2) return 0;
        total += size;
        int length = (int)strlen(label);
        for (int end = 1; end <= length; end++) {
            if (end < length && label[end] != '/') continue;
            memcpy(g[m].name, label, end);
            g[m].size = size;
            g[m].files = 1;
            m++;
        }
    }
    qsort(g, m, sizeof(Group), by_name);
    int u = 0;
    for (int i = 0; i < m; i++) {
        if (u > 0 && strcmp(g[u - 1].name, g[i].name) == 0) {
            g[u - 1].size += g[i].size;
            g[u - 1].files++;
        } else {
            g[u++] = g[i];
        }
    }
    qsort(g, u, sizeof(Group), by_rank);
    printf("%lld\n", total);
    for (int i = 0; i < u && i < k; i++) printf("%s %lld\n", g[i].name, g[i].size);
    free(g);
    return 0;
}

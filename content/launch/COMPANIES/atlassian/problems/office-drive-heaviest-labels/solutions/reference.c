#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long id, size;
    int at;
    char tags[24];
} Record;

typedef struct {
    char name[8];
    long long size;
    int files;
} Group;

static int by_id(const void* a, const void* b) {
    const Record* x = a;
    const Record* y = b;
    if (x->id != y->id) return x->id < y->id ? -1 : 1;
    return x->at - y->at;
}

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
    Record* r = (Record*)malloc(n * sizeof(Record));
    for (int i = 0; i < n; i++) {
        scanf("%lld %lld %23s", &r[i].id, &r[i].size, r[i].tags);
        r[i].at = i;
    }
    qsort(r, n, sizeof(Record), by_id);
    Group* g = (Group*)malloc((3 * n + 1) * sizeof(Group));
    int m = 0;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        if (i + 1 < n && r[i + 1].id == r[i].id) continue;
        if (r[i].size == 0) continue;
        total += r[i].size;
        if (strcmp(r[i].tags, "-") == 0) continue;
        for (char* tag = strtok(r[i].tags, ","); tag; tag = strtok(NULL, ",")) {
            strcpy(g[m].name, tag);
            g[m].size = r[i].size;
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
    free(r);
    free(g);
    return 0;
}

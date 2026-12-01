#include <stdio.h>
#include <stdlib.h>

/* C has no hash map, so this one sorts (id, position) pairs and gives each song a small id: its
   rank among the different ids. Then last[rank] is a plain array. Same two-pointer idea,
   O(n log n) for the sort. */
typedef struct {
    int v, i;
} Item;

static int cmp_item(const void *pa, const void *pb) {
    const Item *a = pa, *b = pb;
    return (a->v > b->v) - (a->v < b->v);
}

static int read_int(void) {
    int c = getchar();
    while (c != EOF && (c < '0' || c > '9')) c = getchar();
    int x = 0;
    while (c >= '0' && c <= '9') {
        x = x * 10 + (c - '0');
        c = getchar();
    }
    return x;
}

int main(void) {
    int n = read_int();
    Item *it = malloc(sizeof(Item) * (size_t)n);
    int *rank = malloc(sizeof(int) * (size_t)n), *last = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) {
        it[i].v = read_int();
        it[i].i = i;
    }
    qsort(it, (size_t)n, sizeof(Item), cmp_item);
    int r = -1;
    for (int k = 0; k < n; k++) {
        if (k == 0 || it[k].v != it[k - 1].v) r++;
        rank[it[k].i] = r;
    }
    for (int i = 0; i < n; i++) last[i] = -1;
    int left = 0, best = 0, start = 0;
    for (int right = 0; right < n; right++) {
        int id = rank[right];
        if (last[id] >= left) left = last[id] + 1;
        last[id] = right;
        if (right - left + 1 > best) {
            best = right - left + 1;
            start = left;
        }
    }
    printf("%d %d\n", best, start + 1);
    free(it);
    free(rank);
    free(last);
    return 0;
}

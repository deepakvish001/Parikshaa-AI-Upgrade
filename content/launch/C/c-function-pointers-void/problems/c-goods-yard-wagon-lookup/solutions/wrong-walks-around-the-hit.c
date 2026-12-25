#include <stdio.h>
#include <stdlib.h>

struct Wagon {
    int priority, due, id;
};

int cmpKey(const void *key, const void *item) {
    const struct Wagon *x = key, *y = item;
    if (x->priority != y->priority) return (x->priority < y->priority) - (x->priority > y->priority);
    return (x->due > y->due) - (x->due < y->due);
}

int cmpWagon(const void *a, const void *b) {
    const struct Wagon *x = a, *y = b;
    int c = cmpKey(a, b);
    if (c != 0) return c;
    return (x->id > y->id) - (x->id < y->id);
}

static size_t boundOf(const struct Wagon *list, size_t n, const struct Wagon *key, int past) {
    size_t lo = 0, hi = n;
    while (lo < hi) {
        size_t mid = lo + (hi - lo) / 2;
        int c = cmpKey(key, &list[mid]);
        if (c > 0 || (past && c == 0)) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

void findRange(const struct Wagon *list, size_t n, const struct Wagon *key,
               size_t *first, size_t *count) {
    const struct Wagon *hit = bsearch(key, list, n, sizeof list[0], cmpKey);
    if (!hit) {
        *first = 0;
        *count = 0;
        return;
    }
    size_t lo = (size_t)(hit - list), hi = lo + 1;
    while (lo > 0 && cmpKey(key, &list[lo - 1]) == 0) lo--;
    while (hi < n && cmpKey(key, &list[hi]) == 0) hi++;
    *first = lo;
    *count = hi - lo;
}

int main(void) {
    static struct Wagon list[30000];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) {
        scanf("%d %d", &list[i].priority, &list[i].due);
        list[i].id = i + 1;
    }
    qsort(list, (size_t)n, sizeof list[0], cmpWagon);
    for (int i = 0; i < n; i++) printf("%d%c", list[i].id, i + 1 < n ? ' ' : '\n');
    while (q--) {
        struct Wagon key = {0, 0, 0};
        size_t first = 0, count = 0;
        scanf("%d %d", &key.priority, &key.due);
        findRange(list, (size_t)n, &key, &first, &count);
        if (count) printf("%zu %zu\n", first + 1, count);
        else printf("-1 0\n");
    }
    return 0;
}

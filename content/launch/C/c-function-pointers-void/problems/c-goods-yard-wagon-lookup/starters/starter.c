#include <stdio.h>
#include <stdlib.h>

struct Wagon {
    int priority, due, id;
};

int cmpWagon(const void *a, const void *b) {
    // your code here
    return 0;
}
int cmpKey(const void *key, const void *item) {
    // your code here
    return 0;
}
void findRange(const struct Wagon *list, size_t n, const struct Wagon *key,
               size_t *first, size_t *count) {
    // your code here
    *first = 0;
    *count = 0;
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

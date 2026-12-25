#include <stdio.h>

int *find_copies(const int *ids, int *copies, int n, int id) {
    for (int i = 0; i < n; i++) {
        if (ids[i] == id && copies[i] > 0) return &copies[i];
    }
    for (int i = 0; i < n; i++) {
        if (ids[i] == id) return &copies[i];
    }
    return NULL;
}

int lend(int *count) {
    if (count == NULL) return -1;
    if (*count == 0) return 0;
    *count -= 1;
    return 1;
}

int main(void) {
    static int ids[1000], copies[1000];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &ids[i]);
    for (int i = 0; i < n; i++) scanf("%d", &copies[i]);
    while (q--) {
        int id;
        scanf("%d", &id);
        int *p = find_copies(ids, copies, n, id);
        int result = lend(p);
        int slot = 0;
        for (int i = 0; i < n; i++) {
            if (p == &copies[i]) slot = i + 1;
        }
        if (result == -1) printf("unknown\n");
        else if (slot == 0) printf("wrong pointer\n");
        else if (result == 0) printf("none %d\n", slot);
        else printf("lent %d %d\n", slot, copies[slot - 1]);
    }
    return 0;
}

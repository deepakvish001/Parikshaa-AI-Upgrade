#include <stdio.h>

void swap_books(int **desk, int **cupboard, int m) {
    int *a = *desk;
    int *b = *cupboard;
    for (int k = 0; k < m; k++) {
        int held = a[k];
        a[k] = b[k];
        b[k] = held;
    }
}

int *page_of(int *book, int m, int i) {
    if (i < 1 || i > m) return NULL;
    return book + (i - 1);
}

int add_to(int *cell, const int *amount) {
    if (cell == NULL) return 0;
    *cell += *amount;
    return 1;
}

int main(void) {
    static int first[100000], second[100000];
    int m, q;
    if (scanf("%d %d", &m, &q) != 2) return 0;
    for (int k = 0; k < m; k++) scanf("%d", &first[k]);
    for (int k = 0; k < m; k++) scanf("%d", &second[k]);
    int *desk = first;
    int *cupboard = second;
    while (q--) {
        int op, i, v;
        scanf("%d", &op);
        if (op == 1) {
            swap_books(&desk, &cupboard, m);
            printf("%d\n", desk[0]);
        } else if (op == 2) {
            scanf("%d %d", &i, &v);
            int *cell = page_of(desk, m, i);
            if (add_to(cell, &v)) printf("%d\n", *cell);
            else printf("NO\n");
        } else {
            scanf("%d", &i);
            const int *a = page_of(desk, m, i);
            const int *b = page_of(cupboard, m, i);
            if (a != NULL && b != NULL) printf("%d %d\n", *a, *b);
            else printf("NO\n");
        }
    }
    return 0;
}

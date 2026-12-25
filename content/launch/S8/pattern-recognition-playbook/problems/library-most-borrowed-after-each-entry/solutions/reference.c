#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    return (*(const int*)a > *(const int*)b) - (*(const int*)a < *(const int*)b);
}

/* Writes into screen what shows after each entry. */
void top_books(int q, const char* sign, const int* x, int* screen) {
    /* a max tree over the books in increasing order of number */
    int* books = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) books[i] = x[i];
    qsort(books, q, sizeof(int), by_value);
    int base = 1;
    while (base < q) base *= 2;
    int* tree = (int*)calloc(2 * base, sizeof(int));
    for (int i = 0; i < q; i++) {
        int at = base + (int)((int*)bsearch(&x[i], books, q, sizeof(int), by_value) - books);
        tree[at] += sign[i] == '+' ? 1 : -1;
        for (at /= 2; at >= 1; at /= 2)
            tree[at] = tree[2 * at] > tree[2 * at + 1] ? tree[2 * at] : tree[2 * at + 1];
        if (tree[1] == 0) {
            screen[i] = 0;
            continue;
        }
        int node = 1;
        while (node < base) node = tree[2 * node] == tree[node] ? 2 * node : 2 * node + 1;
        screen[i] = books[node - base];
    }
    free(books);
    free(tree);
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    char* sign = (char*)malloc(q);
    int* x = (int*)malloc(q * sizeof(int));
    int* screen = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf(" %c %d", &sign[i], &x[i]);
    top_books(q, sign, x, screen);
    for (int i = 0; i < q; i++) printf("%d%c", screen[i], i + 1 < q ? ' ' : '\n');
    free(sign);
    free(x);
    free(screen);
    return 0;
}

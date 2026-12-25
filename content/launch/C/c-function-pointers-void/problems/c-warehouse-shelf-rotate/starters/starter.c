#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Crate {
    char code[12];
    int qty;
};

void swapBytes(void *a, void *b, size_t size) {
    // your code here
}
void rotateLeft(void *base, size_t n, size_t size, size_t k) {
    // your code here
}

int main(void) {
    static int weight[2000];
    static struct Crate crate[2000];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &weight[i]);
    for (int i = 0; i < n; i++) scanf("%11s %d", crate[i].code, &crate[i].qty);
    while (q--) {
        char row;
        int l, r, k;
        scanf(" %c %d %d %d", &row, &l, &r, &k);
        if (row == 'W') {
            rotateLeft(weight + l - 1, (size_t)(r - l + 1), sizeof weight[0], (size_t)k);
            printf("%d\n", weight[l - 1]);
        } else {
            rotateLeft(crate + l - 1, (size_t)(r - l + 1), sizeof crate[0], (size_t)k);
            printf("%s:%d\n", crate[l - 1].code, crate[l - 1].qty);
        }
    }
    for (int i = 0; i < n; i++) printf("%d%c", weight[i], i + 1 < n ? ' ' : '\n');
    for (int i = 0; i < n; i++) printf("%s:%d%c", crate[i].code, crate[i].qty, i + 1 < n ? ' ' : '\n');
    return 0;
}

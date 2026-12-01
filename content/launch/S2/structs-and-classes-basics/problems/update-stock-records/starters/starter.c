#include <stdio.h>
#include <string.h>

struct Item {
    char code[11];
    int qty;
};

static struct Item stock[1000];

/* Find the item with this code and add delta to its qty, in place.
   If the new qty would be below 0, ignore this update. */
void apply_update(struct Item *stock, int n, const char *code, int delta) {
    /* TODO: your code here */
}

int main(void) {
    int n, m;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%10s %d", stock[i].code, &stock[i].qty);
    scanf("%d", &m);
    for (int k = 0; k < m; k++) {
        char code[11];
        int delta;
        scanf("%10s %d", code, &delta);
        apply_update(stock, n, code, delta);
    }
    for (int i = 0; i < n; i++) printf("%s %d\n", stock[i].code, stock[i].qty);
    return 0;
}

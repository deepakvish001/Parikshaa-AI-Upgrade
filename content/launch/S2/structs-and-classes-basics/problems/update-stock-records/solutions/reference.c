#include <stdio.h>
#include <string.h>

struct Item {
    char code[11];
    int qty;
};

static struct Item stock[1000];

/* stock is a pointer to the array in main, so the change is made there.
   A change that would make qty negative is ignored. */
void apply_update(struct Item *stock, int n, const char *code, int delta) {
    for (int i = 0; i < n; i++) {
        if (strcmp(stock[i].code, code) == 0) {
            int new_qty = stock[i].qty + delta;
            if (new_qty >= 0) stock[i].qty = new_qty;
            return;
        }
    }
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

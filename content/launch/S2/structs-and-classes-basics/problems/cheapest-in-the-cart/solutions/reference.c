#include <stdio.h>

struct Item {
    char name[21];
    int price;
};

static struct Item cart[20000];

/* Keep the index of the cheapest record. Strict < keeps the first one on a tie. */
int cheapest_index(const struct Item *cart, int n) {
    int best = 0;
    for (int i = 1; i < n; i++) {
        if (cart[i].price < cart[best].price) best = i;
    }
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%20s %d", cart[i].name, &cart[i].price);
    int b = cheapest_index(cart, n);
    printf("%s %d\n", cart[b].name, cart[b].price);
    return 0;
}

#include <stdio.h>

struct Item {
    char name[21];
    int price;
};

static struct Item cart[20000];

/* Return the index of the item with the lowest price.
   On a tie, return the index of the first such item. */
int cheapest_index(const struct Item *cart, int n) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%20s %d", cart[i].name, &cart[i].price);
    int b = cheapest_index(cart, n);
    printf("%s %d\n", cart[b].name, cart[b].price);
    return 0;
}

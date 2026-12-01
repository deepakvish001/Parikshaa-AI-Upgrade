#include <stdio.h>

struct Item {
    char name[21];
    long long price;
    int qty;
};

static struct Item bill[20000];

/* Return the sum of price * qty over every line of the bill (it can pass 2^31 - 1). */
long long bill_total(const struct Item *bill, int n) {
    /* TODO: your code here */
    return 0;
}

/* Return the index of the line with the biggest price * qty.
   On a tie, return the index of the first such line. */
int biggest_line_index(const struct Item *bill, int n) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%20s %lld %d", bill[i].name, &bill[i].price, &bill[i].qty);
    long long total = bill_total(bill, n);
    int b = biggest_line_index(bill, n);
    printf("%lld\n%s\n", total, bill[b].name);
    return 0;
}

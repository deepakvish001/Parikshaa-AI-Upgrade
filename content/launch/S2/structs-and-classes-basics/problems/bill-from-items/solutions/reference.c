#include <stdio.h>

struct Item {
    char name[21];
    long long price;
    int qty;
};

static struct Item bill[20000];

/* Add price * qty of every line. price is long long, so the product is 64-bit too. */
long long bill_total(const struct Item *bill, int n) {
    long long total = 0;
    for (int i = 0; i < n; i++) total += bill[i].price * bill[i].qty;
    return total;
}

/* Keep the index of the line with the biggest price * qty. Strict > keeps the first one on a tie. */
int biggest_line_index(const struct Item *bill, int n) {
    int best = 0;
    for (int i = 1; i < n; i++) {
        if (bill[i].price * bill[i].qty > bill[best].price * bill[best].qty) best = i;
    }
    return best;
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

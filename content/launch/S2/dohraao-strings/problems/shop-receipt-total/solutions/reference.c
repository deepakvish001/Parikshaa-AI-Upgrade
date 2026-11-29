#include <stdio.h>
#include <string.h>

/* Read the price as text: the digits before the dot are rupees, the two after it are paise. */
long long price_to_paise(const char *price) {
    int dot = (int)(strchr(price, '.') - price);
    long long rupees = 0;
    for (int i = 0; i < dot; i++) rupees = rupees * 10 + (price[i] - '0');
    long long paise = (price[dot + 1] - '0') * 10 + (price[dot + 2] - '0');
    return rupees * 100 + paise;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long total = 0;
    char item[32], price[32];
    long long qty;
    for (int i = 0; i < n; i++) {
        scanf("%31s %lld %31s", item, &qty, price);
        total += qty * price_to_paise(price);
    }
    /* %02lld keeps the paise part at two digits. */
    printf("%lld\n%lld.%02lld\n", total, total / 100, total % 100);
    return 0;
}

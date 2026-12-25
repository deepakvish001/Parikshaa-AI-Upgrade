#include <stdio.h>

enum Meal { TEA, BREAKFAST, LUNCH, DINNER };
enum Way { BLOCKED, FREE, BY_COUPON, BY_WALLET };

static const int BREAKFAST_PRICE = 30, LUNCH_PRICE = 65, DINNER_PRICE = 55;
static int card, coupons, wallet;
static int visits, blocked;

int ask_card(void) {
    putchar('C');
    return card;
}

int ask_coupon(void) {
    putchar('U');
    return coupons > 0;
}

int ask_wallet(int price) {
    putchar('W');
    return wallet >= price;
}

int price_of(enum Meal meal) {
    return meal == TEA ? 0 : meal == BREAKFAST ? BREAKFAST_PRICE : meal == LUNCH ? LUNCH_PRICE : DINNER_PRICE;
}

enum Way gate(int price) {
    if (!ask_card()) return BLOCKED;
    return price == 0 ? FREE : ask_coupon() ? BY_COUPON : ask_wallet(price) ? BY_WALLET : BLOCKED;
}

int meals_left(int money, int price) {
    if (price == 0) return -1;
    volatile int rest = money;
    int n = 0;
    while (rest >= price) rest -= price, n++;
    return n;
}

int slip(enum Way way) {
    return (visits++, blocked += way == BLOCKED ? 1 : 0, visits * 10000 + blocked);
}

int main(void) {
    int q, meal;
    if (scanf("%d %d %d", &coupons, &wallet, &q) != 3) return 0;
    while (q--) {
        if (scanf("%d %d", &meal, &card) != 2) return 0;
        int price = price_of((enum Meal)meal);
        enum Way way = gate(price);
        if (way == BY_COUPON) coupons--;
        if (way == BY_WALLET) wallet -= price;
        int left = meals_left(wallet, price);
        int code = slip(way);
        printf(" %d %d %d\n", (int)way, left, code);
    }
    return 0;
}

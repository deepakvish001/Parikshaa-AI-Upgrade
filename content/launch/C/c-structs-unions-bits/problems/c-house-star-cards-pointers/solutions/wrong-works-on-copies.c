#include <stdio.h>

typedef struct {
    int stars;
    int points;
} Card;

void award(Card *c, int p) {
    c->points += p;
    c->stars += c->points / 100;
    c->points %= 100;
}

Card preview(Card c, int p) {
    award(&c, p);
    return c;
}

int give_star(Card *from, Card *to) {
    Card a = *from, b = *to;
    if (a.stars == 0) return 0;
    a.stars--;
    b.stars++;
    *from = a;
    *to = b;
    return 1;
}

int main(void) {
    static Card cards[1001];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 1; i <= n; i++)
        if (scanf("%d %d", &cards[i].stars, &cards[i].points) != 2) return 0;
    while (q--) {
        int kind, i, x;
        if (scanf("%d %d %d", &kind, &i, &x) != 3) return 0;
        if (kind == 1) {
            award(&cards[i], x);
            printf("%d %d\n", cards[i].stars, cards[i].points);
        } else if (kind == 2) {
            Card seen = preview(cards[i], x);
            printf("%d %d %d %d\n", seen.stars, seen.points, cards[i].stars, cards[i].points);
        } else {
            int ok = give_star(&cards[i], &cards[x]);
            printf("%d %d %d\n", ok, cards[i].stars, cards[x].stars);
        }
    }
    return 0;
}

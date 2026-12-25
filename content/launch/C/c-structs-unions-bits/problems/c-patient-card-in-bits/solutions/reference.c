#include <stdio.h>

typedef struct {
    unsigned age : 7;
    unsigned ward : 4;
    unsigned icu : 1;
    unsigned oxygen : 1;
    unsigned drips : 3;
} Card;

unsigned packCard(Card c) {
    return (unsigned)c.age | (unsigned)c.ward << 7 | (unsigned)c.icu << 11 | (unsigned)c.oxygen << 12 | (unsigned)c.drips << 13;
}

Card unpackCard(unsigned code) {
    Card c;
    c.age = code & 127u;
    c.ward = (code >> 7) & 15u;
    c.icu = (code >> 11) & 1u;
    c.oxygen = (code >> 12) & 1u;
    c.drips = (code >> 13) & 7u;
    return c;
}

static void show(Card c) {
    printf("%u %u %u %u %u %u\n", (unsigned)c.age, (unsigned)c.ward, (unsigned)c.icu, (unsigned)c.oxygen, (unsigned)c.drips, packCard(c));
}

int main(void) {
    unsigned code;
    int q;
    if (scanf("%u %d", &code, &q) != 2) return 0;
    Card c = unpackCard(code);
    show(c);
    while (q--) {
        char t;
        unsigned v;
        if (scanf(" %c %u", &t, &v) != 2) return 0;
        if (t == 'A') c.age = c.age + v;
        else if (t == 'W') c.ward = v;
        else if (t == 'D') c.drips = c.drips + v;
        else if (t == 'I') c.icu = !c.icu;
        else c.oxygen = !c.oxygen;
        show(c);
    }
    return 0;
}

#include <stdio.h>

// TODO: give every member its width, then pack and unpack
typedef struct { unsigned age, ward, icu, oxygen, drips; } Card;
unsigned packCard(Card c) { return 0; }
Card unpackCard(unsigned code) { Card c = {0, 0, 0, 0, 0}; return c; }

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

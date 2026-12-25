#include <stdio.h>

typedef struct {
    unsigned type : 3;
    unsigned express : 1;
    unsigned insured : 1;
    unsigned grams : 20;
    unsigned zone : 7;
} Slip;

unsigned pack(Slip s) {
    return (unsigned)s.type
        | (unsigned)s.express << 3
        | (unsigned)s.insured << 4
        | (unsigned)s.grams << 5
        | (unsigned)s.zone << 25;
}

Slip unpack(unsigned code) {
    Slip s;
    s.type = code & 7u;
    s.express = code >> 3 & 1u;
    s.insured = code >> 4 & 1u;
    s.grams = code >> 5 & 0xFFFFFu;
    s.zone = code >> 25;
    return s;
}

unsigned apply(unsigned code, char op, unsigned v) {
    if (op == 'Z') return code | (v & 127u) << 25;
    Slip s = unpack(code);
    if (op == 'T') s.type = v;
    else if (op == 'Z') s.zone = v;
    else if (op == 'I') s.insured = v;
    else if (op == 'G') s.grams = s.grams + v;
    else s.express = !s.express;
    return pack(s);
}

static void show(unsigned code) {
    Slip s = unpack(code);
    printf("%u %u %u %u %u %u\n", code, (unsigned)s.type, (unsigned)s.express, (unsigned)s.insured, (unsigned)s.grams, (unsigned)s.zone);
}

int main(void) {
    int q;
    unsigned type, express, insured, grams, zone;
    if (scanf("%d %u %u %u %u %u", &q, &type, &express, &insured, &grams, &zone) != 6) return 0;
    Slip s = {type, express, insured, grams, zone};
    unsigned code = pack(s);
    printf("%u\n", code);
    while (q--) {
        char op;
        unsigned v;
        scanf(" %c %u", &op, &v);
        code = apply(code, op, v);
        show(code);
    }
    return 0;
}

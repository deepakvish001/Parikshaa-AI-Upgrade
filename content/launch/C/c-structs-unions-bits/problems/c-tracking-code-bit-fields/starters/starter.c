#include <stdio.h>

typedef struct {
    unsigned type : 3;
    unsigned express : 1;
    unsigned insured : 1;
    unsigned grams : 20;
    unsigned zone : 7;
} Slip;

unsigned pack(Slip s) {
    // TODO: your code here
    return 0;
}
Slip unpack(unsigned code) {
    // TODO: your code here
    Slip s = {0, 0, 0, 0, 0};
    return s;
}
unsigned apply(unsigned code, char op, unsigned v) {
    // TODO: your code here
    return code;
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

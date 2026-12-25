#include <stdio.h>
#include <stdint.h>

#define WORDS 2001

void apply(uint32_t *w, char op, int l, int r) {
    for (int i = l; i <= r; i++) {
        uint32_t m = 1u << (i % 32);
        if (op == 'S') w[i / 32] |= m;
        else if (op == 'C') w[i / 32] &= ~m;
        else w[i / 32] ^= m;
    }
}

int is_on(const uint32_t *w, int i) {
    return (w[i / 32] >> (i % 32)) & 1u;
}

static uint32_t strip[WORDS];

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    while (q--) {
        char op;
        int l, r;
        if (scanf(" %c %d", &op, &l) != 2) break;
        if (op == '?') {
            printf("%d\n", is_on(strip, l));
            continue;
        }
        if (scanf("%d", &r) != 1) break;
        apply(strip, op, l, r);
    }
    int on = 0;
    for (int k = 0; k < WORDS; k++)
        for (uint32_t x = strip[k]; x; x &= x - 1) on++;
    printf("%d\n", on);
    return 0;
}

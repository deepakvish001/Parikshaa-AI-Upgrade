#include <stdio.h>
#include <stdint.h>

#define WORDS 2001

void apply(uint32_t *w, char op, int l, int r) {
    int first = l / 32, last = r / 32;
    for (int k = first; k <= last; k++) {
        uint32_t m = 0xFFFFFFFFu;
        if (k == first) m &= 0xFFFFFFFFu << (l % 32);
        if (k == last) m &= 0xFFFFFFFFu >> (31 - r % 32);
        if (op == 'S') w[k] |= m;
        else if (op == 'C') w[k] &= ~m;
        else w[k] ^= m;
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

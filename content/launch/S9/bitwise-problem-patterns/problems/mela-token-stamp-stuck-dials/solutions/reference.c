#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* p is the dial string. Write for every x[i] the smallest matching number that is at least x[i], or -1. */
void first_tokens(const char* p, int q, const long long* x, long long* result) {
    int size = (int)strlen(p);
    long long one = 0, open = 0;
    for (int i = 0; i < size; i++) {
        one = one * 2 + (p[i] == '1');
        open = open * 2 + (p[i] == '?');
    }
    for (int i = 0; i < q; i++) {
        long long v = x[i], bad = (v ^ one) & ~open, best = -1;
        if (bad == 0 && (v >> size) == 0) {
            best = v;
        } else {
            for (int b = 0; b < size; b++) {
                if (!((v >> b) & 1) && (((open | one) >> b) & 1) && (bad >> (b + 1)) == 0) {
                    best = ((v >> (b + 1)) << (b + 1)) | (1LL << b) | (one & ((1LL << b) - 1));
                    break;
                }
            }
        }
        result[i] = best;
    }
}

int main(void) {
    static long long x[40000], result[40000];
    char p[64];
    int q;
    if (scanf("%63s %d", p, &q) != 2) return 0;
    for (int i = 0; i < q; i++) scanf("%lld", &x[i]);
    first_tokens(p, q, x, result);
    for (int i = 0; i < q; i++) printf("%lld\n", result[i]);
    return 0;
}

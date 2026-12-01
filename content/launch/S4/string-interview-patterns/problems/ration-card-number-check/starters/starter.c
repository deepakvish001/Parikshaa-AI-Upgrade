#include <stdio.h>

int is_plain_int32(const char* tok) {
    /* TODO: return 1 if tok is a valid 32-bit signed integer written plainly, else 0. */
    return 0;
}

int main(void) {
    int t;
    static char tok[64];
    if (scanf("%d", &t) != 1) return 0;
    for (int k = 0; k < t; k++) {
        scanf("%63s", tok);
        puts(is_plain_int32(tok) ? "YES" : "NO");
    }
    return 0;
}

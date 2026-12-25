#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const char* DIGITS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

/* code is written in base a. Write the same number in base b into out. */
void change_base(const char* code, int a, int b, char* out) {
    long long value = 0;
    for (int i = 0; code[i]; i++) value = value * a + (strchr(DIGITS, code[i]) - DIGITS);
    char back[64];
    int n = 0;
    do {
        back[n++] = DIGITS[value % b];
        value /= b;
    } while (value > 0);
    for (int i = 0; i < n; i++) out[i] = back[n - 1 - i];
    out[n] = 0;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        int a, b;
        char code[64], out[64];
        if (scanf("%d %d %63s", &a, &b, code) != 3) return 0;
        change_base(code, a, b, out);
        puts(out);
    }
    return 0;
}

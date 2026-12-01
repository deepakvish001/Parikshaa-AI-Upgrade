#include <stdio.h>
#include <string.h>

/* Writes into r the number x with a comma before every group of 3 digits, counted from the right. */
void with_commas(long long x, char *r) {
    char s[32];
    sprintf(s, "%lld", x);
    const char *d = s;
    int len = 0;
    if (s[0] == '-') {
        r[len++] = '-';
        d = s + 1;
    }
    int size = (int)strlen(d);
    for (int i = 0; i < size; i++) {
        if (i > 0 && (size - i) % 3 == 0) r[len++] = ',';
        r[len++] = d[i];
    }
    r[len] = '\0';
}

int main(void) {
    static char out[1 << 20];
    char r[40];
    int t;
    if (scanf("%d", &t) != 1) return 0;
    size_t len = 0;
    while (t--) {
        long long x;
        if (scanf("%lld", &x) != 1) break;
        with_commas(x, r);
        size_t l = strlen(r);
        memcpy(out + len, r, l);
        len += l;
        out[len++] = '\n';
    }
    fwrite(out, 1, len, stdout);
    return 0;
}

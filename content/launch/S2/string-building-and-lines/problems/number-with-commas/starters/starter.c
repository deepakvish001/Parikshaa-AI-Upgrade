#include <stdio.h>
#include <string.h>

/* Write into r the number x with a comma before every group of 3 digits, counted from the right:
   1234567 gives "1,234,567" and -1000 gives "-1,000". Start from the digits that sprintf gives. */
void with_commas(long long x, char *r) {
    /* TODO: your code here */
    r[0] = '\0';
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

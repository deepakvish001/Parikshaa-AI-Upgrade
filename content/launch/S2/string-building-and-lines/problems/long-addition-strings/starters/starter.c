#include <stdio.h>
#include <string.h>

static char a[100005], b[100005], r[100010];
static char out[500000];

/* Write into r the sum of a and b, two non-negative numbers given as digit strings
   (up to 10^5 digits, maybe with leading zeros), with no leading zeros ("0" for zero).
   Add digit by digit from the right with a carry; they do not fit in long long. */
void add_strings(const char *a, const char *b, char *r) {
    /* TODO: your code here */
    r[0] = '\0';
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    size_t len = 0;
    while (t--) {
        if (scanf("%100000s %100000s", a, b) != 2) break;
        add_strings(a, b, r);
        size_t l = strlen(r);
        memcpy(out + len, r, l);
        len += l;
        out[len++] = '\n';
    }
    fwrite(out, 1, len, stdout);
    return 0;
}

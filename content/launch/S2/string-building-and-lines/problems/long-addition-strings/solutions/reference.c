#include <stdio.h>
#include <string.h>

static char a[100005], b[100005], r[100010];
static char out[500000];

/* Writes into r the sum of two numbers given as digit strings, added from the right with a carry.
   The digits come out in reverse order; they are cut and reversed once at the end. */
void add_strings(const char *a, const char *b, char *r) {
    int i = (int)strlen(a) - 1, j = (int)strlen(b) - 1;
    int carry = 0, len = 0;
    while (i >= 0 || j >= 0 || carry > 0) {
        int d = carry;
        if (i >= 0) d += a[i--] - '0';
        if (j >= 0) d += b[j--] - '0';
        r[len++] = (char)('0' + d % 10);
        carry = d / 10;
    }
    while (len > 1 && r[len - 1] == '0') len--;
    for (int x = 0, y = len - 1; x < y; x++, y--) {
        char c = r[x];
        r[x] = r[y];
        r[y] = c;
    }
    r[len] = '\0';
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

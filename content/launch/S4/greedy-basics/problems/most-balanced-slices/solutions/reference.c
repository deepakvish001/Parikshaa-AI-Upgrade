#include <stdio.h>

static char s[200005];
static char out[1600005];

int main(void) {
    int n;
    if (scanf("%d %200000s", &n, s) != 2) return 0;
    /* bal = (L steps) - (R steps) in the current piece; cut whenever it is 0. */
    int bal = 0, start = 0, count = 0, len = 0;
    for (int i = 0; i < n; i++) {
        bal += (s[i] == 'L') ? 1 : -1;
        if (bal == 0) {
            if (count > 0) out[len++] = ' ';
            len += sprintf(out + len, "%d", i - start + 1);
            count++;
            start = i + 1;
        }
    }
    printf("%d\n%s\n", count, out);
    return 0;
}

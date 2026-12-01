#include <stdio.h>
#include <string.h>

static char s[500005];
static char st[500005];

/* For a closer, the opener it needs; 0 for an opener. */
char need_of(char c) {
    if (c == ')') return '(';
    if (c == ']') return '[';
    if (c == '}') return '{';
    if (c == '>') return '<';
    return 0;
}

int longest_balanced_prefix(const char *str) {
    int sz = 0;   /* st[sz - 1] is the newest waiting opener */
    int best = 0; /* the longest balanced prefix found so far */
    for (int i = 0; str[i]; i++) {
        char need = need_of(str[i]);
        if (need == 0) {
            st[sz++] = str[i];
        } else {
            if (sz == 0 || st[sz - 1] != need) break;
            sz--;
            if (sz == 0) best = i + 1;
        }
    }
    return best;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        scanf("%500000s", s);
        printf("%d\n", longest_balanced_prefix(s));
    }
    return 0;
}

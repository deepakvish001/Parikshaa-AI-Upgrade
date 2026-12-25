#include <stdio.h>

static int next_token;
static int serving;

int issue_token(void) {
    return next_token++;
}

int call_next(void) {
    return serving + 1 < next_token ? ++serving : -1;
}

int cancel_last(void) {
    return serving + 1 < next_token ? next_token-- : -1;
}

int main(void) {
    int s, q, kind;
    if (scanf("%d %d", &s, &q) != 2) return 0;
    next_token = s;
    serving = s - 1;
    while (q--) {
        if (scanf("%d", &kind) != 1) return 0;
        int got = kind == 1 ? issue_token() : kind == 2 ? call_next() : cancel_last();
        printf("%d\n", got);
    }
    printf("%d %d\n", next_token, serving);
    return 0;
}

#include <stdio.h>
#include <string.h>

static char s[100005];
static int pre[100005];

int main(void) {
    int q;
    if (scanf("%100004s %d", s, &q) != 2) return 0;
    int n = (int)strlen(s);
    /* pre[i] = how many of the pairs (1, 2), ..., (i, i + 1) have the same letter. pre[0] = 0. */
    pre[0] = 0;
    for (int i = 1; i < n; i++) pre[i] = pre[i - 1] + (s[i - 1] == s[i] ? 1 : 0);
    for (int k = 0; k < q; k++) {
        int l, r;
        scanf("%d %d", &l, &r);
        /* Pairs inside l..r have their left student in l..r - 1. */
        printf("%d\n", pre[r - 1] - pre[l - 1]);
    }
    return 0;
}

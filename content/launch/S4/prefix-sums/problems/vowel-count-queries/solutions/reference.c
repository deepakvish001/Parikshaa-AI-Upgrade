#include <stdio.h>
#include <stdlib.h>

static char s[100005];

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    scanf("%100004s", s);
    /* pre[i] = number of vowels among the first i letters. pre[0] = 0: no letters yet. */
    int *pre = calloc((size_t)n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) {
        char c = s[i - 1]; /* the string is 0-based, so letter number i is s[i - 1] */
        int vowel = (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u');
        pre[i] = pre[i - 1] + vowel;
    }
    char *out = malloc((size_t)q * 8 + 1);
    size_t len = 0;
    for (int k = 0; k < q; k++) {
        int l, r;
        scanf("%d %d", &l, &r);
        len += (size_t)sprintf(out + len, "%d\n", pre[r] - pre[l - 1]);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(pre);
    return 0;
}

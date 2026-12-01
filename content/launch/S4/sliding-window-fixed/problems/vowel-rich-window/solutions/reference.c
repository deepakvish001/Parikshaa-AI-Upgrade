#include <stdio.h>
#include <string.h>

static char s[200005];

int main(void) {
    int k;
    if (scanf("%200004s %d", s, &k) != 2) return 0;
    int n = (int)strlen(s);
    /* isv[c - 'a'] is 1 for a, e, i, o, u and 0 for every other letter (y is not a vowel here). */
    int isv[26] = {0};
    isv['a' - 'a'] = isv['e' - 'a'] = isv['i' - 'a'] = isv['o' - 'a'] = isv['u' - 'a'] = 1;
    int cnt = 0;
    for (int i = 0; i < k; i++) cnt += isv[s[i] - 'a'];
    int best = cnt, start = 1;
    /* Slide: letter i comes in, letter i - k leaves (0-based). The piece now starts at i - k + 2. */
    for (int i = k; i < n; i++) {
        cnt += isv[s[i] - 'a'] - isv[s[i - k] - 'a'];
        if (cnt > best) { /* strictly more: on a tie the earlier start stays */
            best = cnt;
            start = i - k + 2;
        }
    }
    printf("%d %d\n", best, start);
    return 0;
}

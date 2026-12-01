#include <stdio.h>
#include <string.h>

/* Count the letters in 26 boxes. At most one letter may have an odd count; if more are odd,
   write "" into p and return 0. Otherwise write the smallest palindrome into p: the left half
   a..z (each letter cnt / 2 times), the odd letter, then the left half reversed; return 1. */
int smallest_palindrome(const char *w, char *p) {
    int cnt[26] = {0};
    for (int i = 0; w[i]; i++) cnt[w[i] - 'a']++;
    int odd = 0;
    for (int c = 0; c < 26; c++) {
        if (cnt[c] % 2 == 1) odd++;
    }
    p[0] = '\0';
    if (odd > 1) return 0;
    int len = 0;
    char mid = 0;
    for (int c = 0; c < 26; c++) {
        if (cnt[c] % 2 == 1) mid = (char)('a' + c);
        for (int k = 0; k < cnt[c] / 2; k++) p[len++] = (char)('a' + c);
    }
    int half = len;
    if (mid) p[len++] = mid;
    for (int k = half - 1; k >= 0; k--) p[len++] = p[k];
    p[len] = '\0';
    return 1;
}

int main(void) {
    static char w[500005], p[500005];
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        if (scanf("%500004s", w) != 1) break;
        if (smallest_palindrome(w, p)) printf("YES %s\n", p);
        else printf("NO\n");
    }
    return 0;
}

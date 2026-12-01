#include <stdio.h>
#include <string.h>

static char s[200005];

static int is_vowel(char c) {
    /* Both cases count: 'A' and 'a' are vowels, 'y' is not. */
    return c != '\0' && strchr("aeiouAEIOU", c) != NULL;
}

int main(void) {
    int n;
    if (scanf("%d %200004s", &n, s) != 2) return 0;
    /* l walks right from the start, r walks left from the end. Each pair of vowels they stop on swaps. */
    int l = 0, r = n - 1;
    while (l < r) {
        if (!is_vowel(s[l])) {
            l++;
        } else if (!is_vowel(s[r])) {
            r--;
        } else {
            char t = s[l];
            s[l] = s[r];
            s[r] = t;
            l++;
            r--;
        }
    }
    printf("%s\n", s);
    return 0;
}

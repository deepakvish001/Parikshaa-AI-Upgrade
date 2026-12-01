#include <stdio.h>
#include <string.h>

static char s[300001], p[300001];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        scanf("%300000s %300000s", s, p);
        size_t ns = strlen(s), np = strlen(p);
        /* i walks the sign s, j walks the word p. i moves on every step, j only when s[i]
           is the letter p needs next, so a letter of s is used at most once. */
        size_t i = 0, j = 0;
        while (i < ns && j < np) {
            if (s[i] == p[j]) j++;
            i++;
        }
        puts(j == np ? "YES" : "NO");
    }
    return 0;
}

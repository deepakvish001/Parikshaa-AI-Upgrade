#include <stdio.h>

static char buf[200005];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int c[26];
        for (int i = 0; i < 26; i++) scanf("%d", &c[i]);
        /* Every letter is used in mirror pairs, except at most 1 letter for the middle cell. */
        int odds = 0, oddLetter = -1;
        for (int i = 0; i < 26; i++)
            if (c[i] % 2 == 1) { odds++; oddLetter = i; }
        if (odds > 1) {
            puts("-1");
            continue;
        }
        int len = 0;
        for (int i = 0; i < 26; i++)
            for (int j = 0; j < c[i] / 2; j++) buf[len++] = (char) ('a' + i);
        int half = len;
        if (oddLetter >= 0) buf[len++] = (char) ('a' + oddLetter);
        for (int j = half - 1; j >= 0; j--) buf[len++] = buf[j];
        buf[len] = '\0';
        puts(buf);
    }
    return 0;
}

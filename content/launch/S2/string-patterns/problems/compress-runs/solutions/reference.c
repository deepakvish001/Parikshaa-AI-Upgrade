#include <stdio.h>
#include <string.h>

static char s[100010], r[200010];

/* Write the run-length form of s into r: each run becomes its letter and its length. */
void compress(const char *s, char *r) {
    int n = (int)strlen(s), i = 0, pos = 0;
    while (i < n) {
        int j = i;
        while (j < n && s[j] == s[i]) j++;
        pos += sprintf(r + pos, "%c%d", s[i], j - i);
        i = j;
    }
    r[pos] = '\0';
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        scanf("%100005s", s);
        compress(s, r);
        puts(r);
    }
    return 0;
}

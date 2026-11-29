#include <stdio.h>
#include <string.h>

static char s[100010], r[200010];

/* Write the run-length form of s into r: every run of equal letters becomes the letter and then
   the length of the run, like ddddffs -> d4f2s1. A length can have several digits. */
void compress(const char *s, char *r) {
    /* TODO: your code here */
    r[0] = '\0';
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

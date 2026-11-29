#include <stdio.h>
#include <string.h>

/* s is pairs of a small letter and a number (1 to 10^9), like "r3g2b1".
   Return the k-th letter (k starts from 1) of the long word that s stands for,
   without writing that word out. k can be up to 10^14, so it is a long long. */
char kth_char(const char *s, long long k) {
    /* TODO: your code here */
    return '?';
}

int main(void) {
    static char s[800005];
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long k;
        if (scanf("%800004s %lld", s, &k) != 2) break;
        printf("%c\n", kth_char(s, k));
    }
    return 0;
}

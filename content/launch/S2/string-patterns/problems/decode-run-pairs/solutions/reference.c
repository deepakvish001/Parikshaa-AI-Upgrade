#include <stdio.h>
#include <string.h>

/* Walk the pairs without ever writing the long word. For each pair read the letter and
   its number (j moves over the digits: num = num * 10 + digit). If k <= num, the k-th letter
   is inside this pair. Otherwise these num letters come before it: k -= num, next pair.
   Numbers go up to 10^9 and k up to 10^14, so k and num are long long. */
char kth_char(const char *s, long long k) {
    int n = (int)strlen(s);
    int i = 0;
    while (i < n) {
        char ch = s[i];
        int j = i + 1;
        long long num = 0;
        while (j < n && s[j] >= '0' && s[j] <= '9') {
            num = num * 10 + (s[j] - '0');
            j++;
        }
        if (k <= num) return ch;
        k -= num;
        i = j;
    }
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

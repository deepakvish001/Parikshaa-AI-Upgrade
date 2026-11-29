#include <stdio.h>

/* s is a string of 1 to 18 digits, maybe with leading zeros, like "000250".
   Write "<number> <number times 2>" into res with no leading zeros, like "250 500".
   A string of only zeros is the number 0. Use a long long and sprintf(res, "%lld %lld", ...). */
void clean_and_double(const char *s, char *res) {
    /* TODO: your code here */
    res[0] = '\0';
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char s[32], res[64];
    while (t--) {
        scanf("%31s", s);
        clean_and_double(s, res);
        printf("%s\n", res);
    }
    return 0;
}

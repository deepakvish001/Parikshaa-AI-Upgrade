#include <stdio.h>

/* Read the digits into a 64-bit number (leading zeros add nothing), then write it and its double. */
void clean_and_double(const char *s, char *res) {
    long long value = 0;
    for (int i = 0; s[i]; i++) value = value * 10 + (s[i] - '0');
    sprintf(res, "%lld %lld", value, value * 2);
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

#include <stdio.h>

/* Build the number digit by digit: shift what we have one place left, then add the new digit. */
long long to_number(const char *s) {
    long long n = 0;
    for (int i = 0; s[i] != '\0'; i++) {
        int d = s[i] - '0';
        n = n * 10 + d;
    }
    return n;
}

int main(void) {
    int t;
    char s[32];
    if (scanf("%d", &t) != 1) return 0;
    for (int k = 0; k < t; k++) {
        if (scanf("%20s", s) != 1) return 0;
        long long n = to_number(s);
        printf("%lld %lld\n", n, n + 1);
    }
    return 0;
}

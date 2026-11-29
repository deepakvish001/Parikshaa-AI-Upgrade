#include <stdio.h>
#include <string.h>

/* Write "<how many digits n has> <the sum of its digits>" into res, like "4 10" for 2026.
   0 has one digit. Tip: sprintf(s, "%lld", n) writes n as text, one character per digit. */
void digit_info(long long n, char *res) {
    /* TODO: your code here */
    res[0] = '\0';
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char res[32];
    while (t--) {
        long long n;
        scanf("%lld", &n);
        digit_info(n, res);
        printf("%s\n", res);
    }
    return 0;
}

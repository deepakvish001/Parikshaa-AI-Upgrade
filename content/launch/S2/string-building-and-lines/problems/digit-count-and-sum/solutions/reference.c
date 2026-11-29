#include <stdio.h>
#include <string.h>

/* Write n as text: the length is the digit count, and each character is one digit. */
void digit_info(long long n, char *res) {
    char s[32];
    sprintf(s, "%lld", n);
    int len = (int)strlen(s), total = 0;
    for (int i = 0; i < len; i++) total += s[i] - '0';
    sprintf(res, "%d %d", len, total);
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

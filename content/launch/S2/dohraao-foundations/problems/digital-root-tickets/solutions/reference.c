#include <stdio.h>

static char ticket[100005];

/* The ticket is text: add the value of every digit character. */
long long text_digit_sum(const char *ticket) {
    long long total = 0;
    for (int i = 0; ticket[i] != '\0'; i++) total += ticket[i] - '0';
    return total;
}

/* Recursion on a number: last digit + digit sum of the rest. */
long long digit_sum(long long n) {
    if (n < 10) return n;
    return n % 10 + digit_sum(n / 10);
}

long long digital_root(long long n) {
    if (n < 10) return n; /* base case: one digit left */
    return digital_root(digit_sum(n));
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        scanf("%100004s", ticket);
        printf("%lld\n", digital_root(text_digit_sum(ticket)));
    }
    return 0;
}

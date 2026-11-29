#include <stdio.h>
#include <string.h>

static char s[100005];

/* Return the sum of the digits in w ('7' is worth 7). */
int digit_sum(const char *w) {
    /* TODO: your code here */
    return 0;
}

/* Return how many characters of w are letters (capital or small). */
int letter_count(const char *w) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    if (scanf("%100004s", s) != 1) return 0;
    printf("%d %d\n", digit_sum(s), letter_count(s));
    return 0;
}

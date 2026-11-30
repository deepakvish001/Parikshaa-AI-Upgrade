#include <stdio.h>
#include <string.h>

static char s[100005];

/* The digit character c is worth c - '0', not its code. */
int digit_sum(const char *w) {
    int total = 0;
    for (int i = 0; w[i] != '\0'; i++) {
        if (w[i] >= '0' && w[i] <= '9') total += w[i] - '0';
    }
    return total;
}

int letter_count(const char *w) {
    int count = 0;
    for (int i = 0; w[i] != '\0'; i++) {
        char c = w[i];
        if ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z')) count++;
    }
    return count;
}

int main(void) {
    if (scanf("%100004s", s) != 1) return 0;
    printf("%d %d\n", digit_sum(s), letter_count(s));
    return 0;
}

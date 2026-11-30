#include <stdio.h>
#include <string.h>

char s[5005];

int digit_sum(const char* str, int n, int i) {
    /* Base case: past the last character, nothing is left to add. */
    if (i == n) return 0;
    /* One character to one digit: '7' - '0' = 7. Never the character code itself.
       Leap of faith: digit_sum(str, n, i + 1) is the sum of str[i+1..]. */
    return (str[i] - '0') + digit_sum(str, n, i + 1);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        scanf("%5004s", s);
        printf("%d\n", digit_sum(s, (int)strlen(s), 0));
    }
    return 0;
}

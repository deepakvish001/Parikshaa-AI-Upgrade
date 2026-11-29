#include <stdio.h>
#include <string.h>

char s[5005];

/* Return the sum of the digits str[i], str[i+1], ..., str[n - 1], using recursion (no loop).
   Base case: i == n, nothing left. One character to its digit: str[i] - '0'. */
int digit_sum(const char* str, int n, int i) {
    /* TODO: your code here */
    return 0;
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

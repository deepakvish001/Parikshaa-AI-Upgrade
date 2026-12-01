#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char *s = malloc((size_t)n + 2);
    if (scanf("%s", s) != 1) return 0;
    /* The window s[left..right] holds at most 1 missed day ('0').
       Striking out 1 day of the window leaves right - left practice days in a row. */
    int best = 0, zeros = 0, left = 0;
    for (int right = 0; right < n; right++) {
        if (s[right] == '0') zeros++;
        while (zeros > 1) {
            if (s[left] == '0') zeros--;
            left++;
        }
        if (right - left > best) best = right - left;
    }
    printf("%d\n", best);
    free(s);
    return 0;
}

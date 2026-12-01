#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* One left-to-right pass with a stack: whenever the top is a and the next dot is b, the pair
   "ab" is removed. s is rewritten in place with the dots that are left; returns the pairs. */
long long remove_pairs(char *s, char a, char b) {
    int top = 0; /* s[0..top) is the stack */
    long long removed = 0;
    for (int i = 0; s[i]; i++) {
        char c = s[i];
        if (top > 0 && s[top - 1] == a && c == b) {
            top--;
            removed++;
        } else {
            s[top++] = c;
        }
    }
    s[top] = '\0';
    return removed;
}

/* Remove the pair that pays more first, then the other pair from what is left. */
long long best_points(char *s, long long x, long long y) {
    if (x >= y) {
        long long k1 = remove_pairs(s, 'R', 'G');
        long long k2 = remove_pairs(s, 'G', 'R');
        return k1 * x + k2 * y;
    }
    long long k1 = remove_pairs(s, 'G', 'R');
    long long k2 = remove_pairs(s, 'R', 'G');
    return k1 * y + k2 * x;
}

int main(void) {
    long long x, y;
    if (scanf("%lld %lld", &x, &y) != 2) return 0;
    char *s = malloc(500005);
    if (scanf("%500004s", s) != 1) return 0;
    printf("%lld\n", best_points(s, x, y));
    return 0;
}

#include <stdio.h>
#include <string.h>

static char w[5001];

/* How many times c appears in s[i .. n - 1]. Capital and small letters are different. */
int count_from(const char *s, int n, int i, char c) {
    /* Base case: i == n, nothing is left, so the count is 0. */
    if (i == n) return 0;
    int here = (s[i] == c) ? 1 : 0;
    /* Leap of faith: count_from(s, n, i + 1, c) counts c in the rest. */
    return here + count_from(s, n, i + 1, c);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        char c;
        scanf("%5000s %c", w, &c);
        printf("%d\n", count_from(w, (int)strlen(w), 0, c));
    }
    return 0;
}

#include <stdio.h>
#include <string.h>

static char w[5001];

/* Return how many times c appears in s[i .. n - 1], using recursion (no loop).
   Base case: i == n, the count is 0. Recursive case: (s[i] == c ? 1 : 0) + count_from(s, n, i + 1, c). */
int count_from(const char *s, int n, int i, char c) {
    /* TODO: your code here */
    return 0;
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

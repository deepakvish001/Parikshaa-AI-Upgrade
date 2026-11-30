#include <stdio.h>
#include <string.h>

static char w[5001];

/* 1 if s[i .. j] reads the same both ways, else 0. */
int is_pal(const char *s, int i, int j) {
    /* Base case: i >= j, zero or one letter is left, and that is always a palindrome. */
    if (i >= j) return 1;
    if (s[i] != s[j]) return 0;
    /* Leap of faith: the outer pair matches, so the answer is the answer for the inside part. */
    return is_pal(s, i + 1, j - 1);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        scanf("%5000s", w);
        int n = (int)strlen(w);
        puts(is_pal(w, 0, n - 1) ? "YES" : "NO");
    }
    return 0;
}

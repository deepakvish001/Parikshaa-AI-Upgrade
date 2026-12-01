#include <stdio.h>
#include <string.h>

/* Return 1 if w reads the same from left to right and from right to left, else 0. */
int is_palindrome(const char *w) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int t;
    static char w[100010];
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        scanf("%100005s", w);
        puts(is_palindrome(w) ? "YES" : "NO");
    }
    return 0;
}

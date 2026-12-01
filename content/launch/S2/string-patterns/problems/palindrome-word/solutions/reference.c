#include <stdio.h>
#include <string.h>

/* i walks in from the left, j from the right. They stop when they meet in the middle. */
int is_palindrome(const char *w) {
    int i = 0;
    int j = (int)strlen(w) - 1;
    while (i < j) {
        if (w[i] != w[j]) return 0;
        i++;
        j--;
    }
    return 1;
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

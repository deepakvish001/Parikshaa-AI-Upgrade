#include <stdio.h>
#include <string.h>

static char a[100010], b[100010];

/* Return 1 if a and b use the same letters, each the same number of times, in any order; else 0. */
int is_anagram(const char *a, const char *b) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        scanf("%100005s %100005s", a, b);
        puts(is_anagram(a, b) ? "YES" : "NO");
    }
    return 0;
}

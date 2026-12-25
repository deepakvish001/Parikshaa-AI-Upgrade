#include <stdio.h>
#include <string.h>

int split_address(const char *s, int *at, int *dot) {
    const char *a = strchr(s, '@');
    if (a == NULL || a != strrchr(s, '@') || a == s) return 0;
    const char *d = strrchr(a, '.');
    if (d == NULL || d == a + 1 || d[1] == '\0') return 0;
    *at = (int)(a - s);
    *dot = (int)(d - s);
    return 1;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        char s[61];
        int at = 0, dot = 0;
        scanf("%60s", s);
        if (split_address(s, &at, &dot))
            printf("%.*s %.*s %s\n", at, s, dot - at - 1, s + at + 1, s + dot + 1);
        else
            puts("NO");
    }
    return 0;
}

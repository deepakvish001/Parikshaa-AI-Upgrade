#include <stdio.h>
#include <string.h>

static char w[100005];
int good[26]; /* good[i] is 1 when letter 'A' + i looks the same in a mirror */

int is_palindrome(const char *s, int n) {
    int i = 0, j = n - 1;
    while (i < j) {
        if (s[i] != s[j]) return 0;
        i++;
        j--;
    }
    return 1;
}

int all_mirror_letters(const char *s, int n) {
    for (int i = 0; i < n; i++)
        if (!good[s[i] - 'A']) return 0;
    return 1;
}

int main(void) {
    const char *m = "AHIMOTUVWXY";
    for (int i = 0; m[i]; i++) good[m[i] - 'A'] = 1;
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        scanf("%100004s", w);
        int n = (int)strlen(w);
        if (!is_palindrome(w, n)) puts("NO");
        else if (all_mirror_letters(w, n)) puts("MIRROR");
        else puts("PALINDROME");
    }
    return 0;
}

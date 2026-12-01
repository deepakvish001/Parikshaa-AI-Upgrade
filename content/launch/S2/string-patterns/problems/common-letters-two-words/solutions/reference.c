#include <stdio.h>
#include <string.h>

/* Two boxes of 26: in_a[c] says "letter c is somewhere in a", in_b[c] the same for b.
   Then walk c from 0 to 25 and write every letter that is in both, in a-z order, into r.
   If there is none, r becomes "NONE". */
void common_letters(const char *a, const char *b, char *r) {
    int in_a[26] = {0}, in_b[26] = {0};
    for (int i = 0; a[i]; i++) in_a[a[i] - 'a'] = 1;
    for (int i = 0; b[i]; i++) in_b[b[i] - 'a'] = 1;
    int len = 0;
    for (int c = 0; c < 26; c++) {
        if (in_a[c] && in_b[c]) r[len++] = (char)('a' + c);
    }
    r[len] = '\0';
    if (len == 0) strcpy(r, "NONE");
}

int main(void) {
    static char a[100005], b[100005], r[32];
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        if (scanf("%100004s %100004s", a, b) != 2) break;
        common_letters(a, b, r);
        printf("%s\n", r);
    }
    return 0;
}

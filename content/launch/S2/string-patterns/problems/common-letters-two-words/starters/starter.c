#include <stdio.h>
#include <string.h>

/* Write into r every letter that is in both a and b, once each, in a-z order, like "ap".
   If no letter is in both words, write "NONE". */
void common_letters(const char *a, const char *b, char *r) {
    /* TODO: your code here */
    r[0] = '\0';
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

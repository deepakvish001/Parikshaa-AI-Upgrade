#include <stdio.h>
#include <string.h>

/* Return the smallest number of single-letter changes that make w a palindrome. */
int count_changes(const char *w) {
    /* TODO: your code here */
    return 0;
}

/* Change s in place into the smallest palindrome in dictionary order that you can get
   with exactly count_changes(s) changes. */
void fix_word(char *s) {
    /* TODO: your code here */
    s[0] = '\0';
}

int main(void) {
    static char w[500005];
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        if (scanf("%500004s", w) != 1) break;
        int k = count_changes(w);
        fix_word(w);
        printf("%d %s\n", k, w);
    }
    return 0;
}

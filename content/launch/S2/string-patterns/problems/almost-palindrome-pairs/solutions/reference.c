#include <stdio.h>
#include <string.h>

/* Each mirror pair (i, n - 1 - i) with i < n - 1 - i is looked at once. A pair whose two
   letters differ needs exactly one change; a pair that matches needs none. */
int count_changes(const char *w) {
    int changes = 0;
    int i = 0, j = (int)strlen(w) - 1;
    while (i < j) {
        if (w[i] != w[j]) changes++;
        i++;
        j--;
    }
    return changes;
}

/* The same walk, but now each differing pair is repaired in place: the bigger letter becomes
   the smaller one, which keeps the word as small as possible in dictionary order. */
void fix_word(char *s) {
    int i = 0, j = (int)strlen(s) - 1;
    while (i < j) {
        if (s[i] != s[j]) {
            char small = s[i] < s[j] ? s[i] : s[j];
            s[i] = small;
            s[j] = small;
        }
        i++;
        j--;
    }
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

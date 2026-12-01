#include <stdio.h>
#include <string.h>

static char s[200005], p[200005];

/* 26 counts and a counter of letters whose count is right, as in the other references. */
int main(void) {
    if (scanf("%200000s %200000s", s, p) != 2) return 0;
    int n = (int)strlen(s), m = (int)strlen(p);
    int need[26] = {0}, have[26] = {0};
    for (int i = 0; i < m; i++) need[p[i] - 'a']++;
    int match = 0;
    for (int x = 0; x < 26; x++)
        if (need[x] == 0) match++;
    long long count = 0;
    int first = -1;
    for (int r = 0; r < n; r++) {
        int c = s[r] - 'a';
        if (have[c] == need[c]) match--;
        have[c]++;
        if (have[c] == need[c]) match++;
        if (r >= m) {
            int d = s[r - m] - 'a';
            if (have[d] == need[d]) match--;
            have[d]--;
            if (have[d] == need[d]) match++;
        }
        if (r >= m - 1 && match == 26) {
            count++;
            if (first == -1) first = r - m + 2;
        }
    }
    printf("%lld %d\n", count, first);
    return 0;
}

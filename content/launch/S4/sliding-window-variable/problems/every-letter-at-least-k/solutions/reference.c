#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    char *s = malloc((size_t)n + 1);
    scanf("%s", s);
    int seen[26] = {0}, letters = 0, best = 0;
    for (int i = 0; i < n; i++) {
        if (!seen[s[i] - 'a']) { seen[s[i] - 'a'] = 1; letters++; }
    }
    /* pass t: windows with at most t different letters; a good piece has exactly t, all >= k times */
    for (int t = 1; t <= letters; t++) {
        int cnt[26] = {0}, uniq = 0, good = 0, l = 0;
        for (int r = 0; r < n; r++) {
            int x = s[r] - 'a';
            if (++cnt[x] == 1) uniq++;
            if (cnt[x] == k) good++;
            while (uniq > t) {
                int y = s[l] - 'a';
                if (cnt[y] == k) good--;
                if (--cnt[y] == 0) uniq--;
                l++;
            }
            if (uniq == t && good == t && r - l + 1 > best) best = r - l + 1;
        }
    }
    printf("%d\n", best);
    free(s);
    return 0;
}

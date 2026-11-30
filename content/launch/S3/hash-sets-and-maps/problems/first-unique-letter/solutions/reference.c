#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* 26 letters: an array of 26 counts does the job of a hash map, with hash ch - 'a'. */
int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    char *s = malloc(500002);
    char *out = malloc((size_t)q * 8 + 1);
    size_t len = 0;
    for (int t = 0; t < q; t++) {
        if (scanf("%500001s", s) != 1) return 0;
        int m = (int)strlen(s);
        int cnt[26] = {0};
        for (int i = 0; i < m; i++) cnt[s[i] - 'a']++;
        int ans = -1;
        for (int i = 0; i < m; i++) {
            if (cnt[s[i] - 'a'] == 1) {
                ans = i + 1;
                break;
            }
        }
        len += (size_t)sprintf(out + len, "%d\n", ans);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(s);
    return 0;
}

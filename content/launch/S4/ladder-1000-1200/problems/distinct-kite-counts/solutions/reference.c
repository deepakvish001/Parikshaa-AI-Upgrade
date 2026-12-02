#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char s[200005];

static int desc(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x < y) - (x > y);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    static char used[200005];
    while (t--) {
        scanf("%200004s", s);
        int cnt[26] = {0}; /* a fresh count for every test case */
        int len = (int)strlen(s);
        for (int i = 0; i < len; i++) cnt[s[i] - 'a']++;
        int counts[26], m = 0;
        for (int i = 0; i < 26; i++)
            if (cnt[i] > 0) counts[m++] = cnt[i];
        qsort(counts, m, sizeof(int), desc); /* largest counts first */
        long long removed = 0;
        int kept[26], k = 0;
        for (int i = 0; i < m; i++) {
            int keep = counts[i];
            while (keep > 0 && used[keep]) keep--;
            removed += counts[i] - keep;
            if (keep > 0) { used[keep] = 1; kept[k++] = keep; }
        }
        for (int i = 0; i < k; i++) used[kept[i]] = 0; /* clear only what this case marked */
        printf("%lld\n", removed);
    }
    return 0;
}

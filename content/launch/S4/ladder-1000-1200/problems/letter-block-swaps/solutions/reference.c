#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char s[200005], t[200005];

static int asc(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        scanf("%200004s %200004s", s, t);
        int cs[26] = {0}, ct[26] = {0}; /* fresh counts for every case */
        for (int i = 0; s[i]; i++) cs[s[i] - 'a']++;
        for (int i = 0; t[i]; i++) ct[t[i] - 'a']++;
        int same_letters = 1;
        for (int i = 0; i < 26; i++)
            if ((cs[i] > 0) != (ct[i] > 0)) same_letters = 0;
        /* Sorting all 26 counts (zeros too) compares the nonzero counts as a multiset. */
        qsort(cs, 26, sizeof(int), asc);
        qsort(ct, 26, sizeof(int), asc);
        int same_counts = memcmp(cs, ct, sizeof cs) == 0;
        puts(same_letters && same_counts ? "YES" : "NO");
    }
    return 0;
}

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* C has no hash map, so the newspaper words are sorted once; a word's copies then sit together,
   and each headline word finds its block with a binary search. used[] counts the copies cut. */
static char paper[100000][11];
static int used[100000];
static int cmpw(const void *a, const void *b) { return strcmp((const char *)a, (const char *)b); }

int main(void) {
    int n, m;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%10s", paper[i]);
    qsort(paper, (size_t)n, sizeof paper[0], cmpw);
    scanf("%d", &m);
    char w[11];
    for (int j = 0; j < m; j++) {
        scanf("%10s", w);
        /* first index whose word is >= w */
        int lo = 0, hi = n;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (strcmp(paper[mid], w) < 0) lo = mid + 1; else hi = mid;
        }
        /* used[lo] counts the copies of this word already cut; the block holds them all */
        int copies = 0;
        while (lo + copies < n && strcmp(paper[lo + copies], w) == 0) copies++;
        if (copies == 0 || used[lo] == copies) {
            printf("NO %s\n", w);
            return 0;
        }
        used[lo]++;
    }
    printf("YES\n");
    return 0;
}

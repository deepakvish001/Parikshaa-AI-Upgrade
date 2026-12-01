#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* At most 2^14 - 1 = 16383 words of at most 14 letters. */
static char words[16384][16];
static int total = 0;
static char s[16], cur[16];
static int n, curLen = 0;

/* Collect every non-empty subsequence (with repeats); the repeats are removed after sorting. */
void collect_subsequences(int i) {
    /* Base case: every letter is decided; cur spells one subsequence. */
    if (i == n) {
        if (curLen > 0) {
            memcpy(words[total], cur, curLen);
            words[total][curLen] = '\0';
            total++;
        }
        return;
    }
    /* Skip s[i], then take it: push it, call, pop it (backtrack). */
    collect_subsequences(i + 1);
    cur[curLen++] = s[i];
    collect_subsequences(i + 1);
    curLen--;
}

static int by_dictionary(const void* a, const void* b) {
    return strcmp((const char*)a, (const char*)b);
}

int main(void) {
    if (scanf("%15s", s) != 1) return 0;
    n = (int)strlen(s);
    collect_subsequences(0);
    qsort(words, total, sizeof(words[0]), by_dictionary);
    /* After sorting, equal words sit next to each other: print a word only if it differs from the last. */
    int distinct = 0;
    for (int k = 0; k < total; k++) {
        if (k > 0 && strcmp(words[k], words[k - 1]) == 0) continue;
        printf("%s\n", words[k]);
        distinct++;
    }
    printf("%d\n", distinct);
    return 0;
}

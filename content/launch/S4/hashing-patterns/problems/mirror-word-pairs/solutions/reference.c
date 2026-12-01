#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* C has no hash map, so we sort the words and count with binary search. A mirror pair is either
   2 copies of 1 palindrome, or 1 copy of w and 1 copy of reverse(w) for a non-palindrome w. */
static char buf[700000];
static char *word[200000];

static int cmp_word(const void *a, const void *b) {
    return strcmp(*(char *const *)a, *(char *const *)b);
}

/* how many slips hold exactly s */
static long long count_of(const char *s, int n) {
    int lo = 0, hi = n;   /* first index with word >= s */
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (strcmp(word[mid], s) < 0) lo = mid + 1; else hi = mid;
    }
    int first = lo;
    hi = n;   /* first index with word > s */
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (strcmp(word[mid], s) <= 0) lo = mid + 1; else hi = mid;
    }
    return lo - first;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    size_t used = 0;
    for (int i = 0; i < n; i++) {
        scanf("%20s", buf + used);
        word[i] = buf + used;
        used += strlen(buf + used) + 1;
    }
    qsort(word, (size_t)n, sizeof(char *), cmp_word);
    long long pairs = 0;
    char rev[24];
    for (int i = 0; i < n;) {
        int j = i;
        while (j < n && strcmp(word[j], word[i]) == 0) j++;
        long long c = j - i;   /* copies of word[i] */
        int len = (int)strlen(word[i]);
        for (int t = 0; t < len; t++) rev[t] = word[i][len - 1 - t];
        rev[len] = '\0';
        int order = strcmp(word[i], rev);
        if (order == 0) pairs += c * (c - 1) / 2;          /* a palindrome pairs with its copies */
        else if (order < 0) pairs += c * count_of(rev, n); /* count each {w, reverse(w)} once */
        i = j;
    }
    printf("%lld\n", pairs);
    return 0;
}

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* A small hash set of substrings of s. A word is stored as (start, len) in s; 2 words are equal when
   they have the same length and the same letters (memcmp). Empty slots have len 0.
   At most n different mirror words exist, so a table of size >= 2 (n + 1) is at most half full. */
static const char *s;
static int *st, *ln;
static unsigned cap;

static unsigned word_hash(int a, int len) {
    unsigned h = 2166136261u;            /* FNV-1a over the letters */
    for (int i = 0; i < len; i++) {
        h ^= (unsigned char)s[a + i];
        h *= 16777619u;
    }
    return h;
}

/* Returns 1 if s[a .. a+len-1] was already in the set; otherwise adds it and returns 0. */
static int add_word(int a, int len) {
    unsigned h = word_hash(a, len) & (cap - 1);
    while (ln[h] != 0) {
        if (ln[h] == len && memcmp(s + st[h], s + a, (size_t)len) == 0) return 1;
        h = (h + 1) & (cap - 1);
    }
    st[h] = a;
    ln[h] = len;
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char *buf = malloc((size_t)n + 1);
    scanf("%s", buf);
    s = buf;
    cap = 1;
    while (cap < 2u * (unsigned)(n + 1)) cap <<= 1;
    st = calloc(cap, sizeof(int));
    ln = calloc(cap, sizeof(int));
    int count = 0;
    for (int c = 0; c < 2 * n - 1; c++) {
        int l = c / 2, r = l + c % 2;
        while (l >= 0 && r < n && s[l] == s[r]) {
            l--;
            r++;
        }
        l++;
        r--;
        /* s[l..r] is the longest mirror word at this centre; walk inwards until a word is already known */
        while (l <= r) {
            if (add_word(l, r - l + 1)) break;
            count++;
            l++;
            r--;
        }
    }
    printf("%d\n", count);
    free(buf);
    free(st);
    free(ln);
    return 0;
}

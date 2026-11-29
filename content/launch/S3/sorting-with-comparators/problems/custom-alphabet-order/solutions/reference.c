#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* rank[c] = place of letter c in the new alphabet. qsort compares 2 words letter by letter by rank;
   if 1 word runs out first, it is a prefix of the other and goes first. */
static int rank_of[26];

typedef struct {
    char w[21];
} Word;

static int cmp_word(const void *pa, const void *pb) {
    const char *a = ((const Word *)pa)->w, *b = ((const Word *)pb)->w;
    int i = 0;
    while (a[i] && b[i]) {
        if (a[i] != b[i]) return rank_of[a[i] - 'a'] < rank_of[b[i] - 'a'] ? -1 : 1;
        i++;
    }
    if (!a[i] && !b[i]) return 0;
    return a[i] ? 1 : -1;
}

int main(void) {
    char alphabet[32];
    int n;
    if (scanf("%26s %d", alphabet, &n) != 2) return 0;
    for (int i = 0; i < 26; i++) rank_of[alphabet[i] - 'a'] = i;
    Word *ws = malloc(sizeof(Word) * (size_t)n);
    for (int i = 0; i < n; i++)
        if (scanf("%20s", ws[i].w) != 1) return 0;
    qsort(ws, (size_t)n, sizeof(Word), cmp_word);
    char *out = malloc((size_t)n * 22 + 1);
    size_t len = 0;
    for (int i = 0; i < n; i++) {
        size_t k = strlen(ws[i].w);
        memcpy(out + len, ws[i].w, k);
        len += k;
        out[len++] = '\n';
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(ws);
    return 0;
}

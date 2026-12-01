#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Each word gets a key: its letters in sorted order. Sorting the word indexes by (key, word) puts every
   shelf together with its words already in order; then the shelves are sorted by their first word. */
static char *buf;     /* all words, each ended by '\0' */
static char *kbuf;    /* all keys, same offsets */
static int *off;

static int cmp_word(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    int c = strcmp(kbuf + off[x], kbuf + off[y]);
    if (c) return c;
    return strcmp(buf + off[x], buf + off[y]);
}

static int *gstart;
static int *idx;

static int cmp_group(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return strcmp(buf + off[idx[gstart[x]]], buf + off[idx[gstart[y]]]);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    buf = malloc(600005 + (size_t)n);
    kbuf = malloc(600005 + (size_t)n);
    off = malloc(sizeof(int) * (size_t)n);
    int pos = 0;
    for (int i = 0; i < n; i++) {
        scanf("%100s", buf + pos);
        int len = (int)strlen(buf + pos);
        off[i] = pos;
        memcpy(kbuf + pos, buf + pos, (size_t)len + 1);
        int cnt[26] = {0};
        for (int j = 0; j < len; j++) cnt[buf[pos + j] - 'a']++;
        int k = pos;
        for (int c = 0; c < 26; c++)
            while (cnt[c]--) kbuf[k++] = (char)('a' + c);
        pos += len + 1;
    }
    idx = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) idx[i] = i;
    qsort(idx, (size_t)n, sizeof(int), cmp_word);
    gstart = malloc(sizeof(int) * (size_t)(n + 1));
    int g = 0;
    for (int i = 0; i < n; i++)
        if (i == 0 || strcmp(kbuf + off[idx[i]], kbuf + off[idx[i - 1]]) != 0) gstart[g++] = i;
    int *glen = malloc(sizeof(int) * (size_t)g);
    for (int k = 0; k < g; k++) glen[k] = (k + 1 < g ? gstart[k + 1] : n) - gstart[k];
    int *order = malloc(sizeof(int) * (size_t)g);
    for (int k = 0; k < g; k++) order[k] = k;
    qsort(order, (size_t)g, sizeof(int), cmp_group);
    char *out = malloc((size_t)pos + 32);
    size_t len = (size_t)sprintf(out, "%d\n", g);
    for (int t = 0; t < g; t++) {
        int k = order[t];
        for (int j = 0; j < glen[k]; j++) {
            const char *w = buf + off[idx[gstart[k] + j]];
            if (j) out[len++] = ' ';
            size_t wl = strlen(w);
            memcpy(out + len, w, wl);
            len += wl;
        }
        out[len++] = '\n';
    }
    fwrite(out, 1, len, stdout);
    return 0;
}

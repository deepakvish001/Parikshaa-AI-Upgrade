#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* qsort is not stable, so the input position is part of the order: key first, then position. */
typedef struct {
    int key, pos;
    char text[20];
} File;

static int cmp_file(const void *pa, const void *pb) {
    const File *a = pa, *b = pb;
    if (a->key != b->key) return (a->key > b->key) - (a->key < b->key);
    return (a->pos > b->pos) - (a->pos < b->pos);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    File *f = malloc(sizeof(File) * (size_t)n);
    for (int i = 0; i < n; i++) {
        char date[11], code[9];
        if (scanf("%10s %8s", date, code) != 2) return 0;
        int d = (date[0] - '0') * 10 + (date[1] - '0');
        int m = (date[3] - '0') * 10 + (date[4] - '0');
        int y = atoi(date + 6);
        f[i].key = y * 10000 + m * 100 + d;
        f[i].pos = i;
        sprintf(f[i].text, "%s %s", date, code);
    }
    qsort(f, (size_t)n, sizeof(File), cmp_file);
    char *out = malloc((size_t)n * 21 + 1);
    size_t len = 0;
    for (int i = 0; i < n; i++) {
        size_t k = strlen(f[i].text);
        memcpy(out + len, f[i].text, k);
        len += k;
        out[len++] = '\n';
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(f);
    return 0;
}

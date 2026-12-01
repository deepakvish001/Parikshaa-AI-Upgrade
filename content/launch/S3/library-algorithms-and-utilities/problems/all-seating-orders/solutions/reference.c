#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* C has no next_permutation: the same 3 steps as in Java, with strcmp on the names. */
static char names[8][3];
static int n;

static void swap(int i, int j) {
    char t[3];
    strcpy(t, names[i]);
    strcpy(names[i], names[j]);
    strcpy(names[j], t);
}

static int cmp(const void *p, const void *q) {
    return strcmp((const char *)p, (const char *)q);
}

static int next_perm(void) {
    int i = n - 2;
    while (i >= 0 && strcmp(names[i], names[i + 1]) >= 0) i--;
    if (i < 0) return 0;
    int j = n - 1;
    while (strcmp(names[j], names[i]) <= 0) j--;
    swap(i, j);
    for (int l = i + 1, r = n - 1; l < r; l++, r--) swap(l, r);
    return 1;
}

int main(void) {
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++)
        if (scanf("%2s", names[i]) != 1) return 0;
    qsort(names, n, sizeof names[0], cmp);
    char *out = malloc(40320 * 24 + 16);
    size_t len = 0;
    int count = 0;
    do {
        count++;
        for (int i = 0; i < n; i++) {
            if (i) out[len++] = ' ';
            size_t m = strlen(names[i]);
            memcpy(out + len, names[i], m);
            len += m;
        }
        out[len++] = '\n';
    } while (next_perm());
    len += sprintf(out + len, "%d\n", count);
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}

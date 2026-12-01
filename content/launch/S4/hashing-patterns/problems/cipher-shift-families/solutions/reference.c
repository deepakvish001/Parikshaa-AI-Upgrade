#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* C has no built-in map, so we sort the signatures: equal ones end up side by side. */
typedef struct { char s[24]; } Key;

static int cmp(const void *a, const void *b) {
    return strcmp(((const Key *)a)->s, ((const Key *)b)->s);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    Key *keys = malloc(sizeof(Key) * (size_t)n);
    char w[32];
    for (int i = 0; i < n; i++) {
        scanf("%31s", w);
        int len = (int)strlen(w);
        for (int j = 0; j < len; j++) keys[i].s[j] = (char)('a' + ((w[j] - w[0]) % 26 + 26) % 26);
        keys[i].s[len] = '\0';
    }
    qsort(keys, (size_t)n, sizeof(Key), cmp);
    int families = 0, largest = 0, i = 0;
    while (i < n) {
        int j = i;
        while (j < n && strcmp(keys[j].s, keys[i].s) == 0) j++;
        families++;
        if (j - i > largest) largest = j - i;
        i = j;
    }
    printf("%d %d\n", families, largest);
    free(keys);
    return 0;
}

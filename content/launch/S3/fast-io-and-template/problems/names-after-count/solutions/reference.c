#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Every name is read with fgets as 1 whole line. sur[i] points at the last word of name i.
   Sorting the indexes by (surname, index) puts each family together, in input order. */
static char (*names)[48];
static char **sur;

static int cmp(const void *a, const void *b) {
    int i = *(const int *)a, j = *(const int *)b;
    int c = strcmp(sur[i], sur[j]);
    if (c != 0) return c;
    return (i > j) - (i < j);
}

int main(void) {
    char line[64];
    if (!fgets(line, sizeof line, stdin)) return 0;
    int n = atoi(line);
    names = malloc((size_t)n * sizeof *names);
    sur = malloc((size_t)n * sizeof *sur);
    int *order = malloc((size_t)n * sizeof *order);
    for (int i = 0; i < n; i++) {
        if (!fgets(names[i], sizeof names[i], stdin)) names[i][0] = '\0';
        names[i][strcspn(names[i], "\r\n")] = '\0';
        char *sp = strrchr(names[i], ' ');
        sur[i] = sp ? sp + 1 : names[i];
        order[i] = i;
    }
    qsort(order, (size_t)n, sizeof *order, cmp);
    for (int k = 0; k < n;) {
        int e = k;
        while (e < n && strcmp(sur[order[e]], sur[order[k]]) == 0) e++;
        printf("%s %d\n", sur[order[k]], e - k);
        for (int t = k; t < e; t++) printf("%s\n", names[order[t]]);
        k = e;
    }
    return 0;
}

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Collect every word (letters only, small case) as an offset into 1 buffer, sort the word list,
   and walk the runs of equal words: the longest run is the answer (the first such run is the
   smallest word), and the number of runs is the number of different words. */
static char *buf;
static int *start;

static int cmp(const void *a, const void *b) {
    return strcmp(buf + start[*(const int *)a], buf + start[*(const int *)b]);
}

int main(void) {
    static char line[100005];
    if (!fgets(line, sizeof line, stdin)) return 0;
    int m = atoi(line);
    buf = malloc(1700000);
    start = malloc(sizeof(int) * 800005);
    int nw = 0, pos = 0;
    for (int k = 0; k < m; k++) {
        if (!fgets(line, sizeof line, stdin)) line[0] = '\0';
        int inword = 0;
        for (char *p = line;; p++) {
            char ch = *p;
            int letter = (ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z');
            if (letter) {
                if (!inword) {
                    start[nw++] = pos;
                    inword = 1;
                }
                buf[pos++] = (char)(ch | 32);
            } else if (inword) {
                buf[pos++] = '\0';
                inword = 0;
            }
            if (ch == '\0') break;
        }
    }
    int *idx = malloc(sizeof(int) * (size_t)(nw + 1));
    for (int i = 0; i < nw; i++) idx[i] = i;
    qsort(idx, (size_t)nw, sizeof(int), cmp);
    int distinct = 0, bestRun = 0, bestAt = 0;
    for (int i = 0; i < nw;) {
        int j = i;
        while (j < nw && strcmp(buf + start[idx[j]], buf + start[idx[i]]) == 0) j++;
        distinct++;
        if (j - i > bestRun) {
            bestRun = j - i;
            bestAt = i;
        }
        i = j;
    }
    printf("%s %d\n%d\n", buf + start[idx[bestAt]], bestRun, distinct);
    return 0;
}

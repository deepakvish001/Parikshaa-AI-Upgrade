#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int nxt[360005][26];
static int is_end[360005];

/* Returns the number of titles in the ladder and writes the index of its last title. */
int longest_ladder(int n, char (*titles)[13], int* last) {
    int used = 1;
    for (int i = 0; i < n; i++) {
        int node = 0;
        for (const char* p = titles[i]; *p; p++) {
            int c = *p - 'a';
            if (nxt[node][c] == 0) nxt[node][c] = used++;
            node = nxt[node][c];
        }
        is_end[node] = 1;
    }
    int best = 0;
    for (int i = 0; i < n; i++) {
        int node = 0, rungs = 0;
        for (const char* p = titles[i]; *p; p++) {
            node = nxt[node][*p - 'a'];
            rungs += is_end[node];
        }
        if (rungs > best || (rungs == best && strcmp(titles[i], titles[*last]) < 0)) {
            best = rungs;
            *last = i;
        }
    }
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char (*titles)[13] = malloc(n * sizeof *titles);
    for (int i = 0; i < n; i++) scanf("%12s", titles[i]);
    int last = 0;
    int best = longest_ladder(n, titles, &last);
    printf("%d %s\n", best, titles[last]);
    return 0;
}

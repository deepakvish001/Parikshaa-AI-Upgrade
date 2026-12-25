#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int nxt[240005][26];
static int through_count[240005];

/* Write into lengths[i] the letters in the shortest clear tag of names[i]. */
void tag_lengths(int n, char (*names)[13], int* lengths) {
    int used = 1;
    for (int i = 0; i < n; i++) {
        int node = 0;
        for (const char* p = names[i]; *p; p++) {
            int c = *p - 'a';
            if (nxt[node][c] == 0) nxt[node][c] = used++;
            node = nxt[node][c];
            through_count[node]++;
        }
    }
    for (int i = 0; i < n; i++) {
        int node = 0, depth = 0;
        for (const char* p = names[i]; *p; p++) {
            node = nxt[node][*p - 'a'];
            depth++;
            if (through_count[node] == 1) break;
        }
        lengths[i] = depth;
    }
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char (*names)[13] = malloc(n * sizeof *names);
    int* lengths = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%12s", names[i]);
    tag_lengths(n, names, lengths);
    for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", lengths[i]);
    printf("\n");
    return 0;
}

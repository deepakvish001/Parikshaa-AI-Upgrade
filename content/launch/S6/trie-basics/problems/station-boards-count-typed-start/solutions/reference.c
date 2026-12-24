#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int nxt[300005][26];
static int through_count[300005];

/* Write into counts[k] the number of names that start with typed[k]. */
void count_starts(int n, char (*names)[11], int q, char (*typed)[11], int* counts) {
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
    for (int k = 0; k < q; k++) {
        int node = 0;
        for (const char* p = typed[k]; *p; p++) {
            node = nxt[node][*p - 'a'];
            if (node == 0) break;
        }
        counts[k] = node ? through_count[node] : 0;
    }
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    char (*names)[11] = malloc(n * sizeof *names);
    char (*typed)[11] = malloc(q * sizeof *typed);
    int* counts = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%10s", names[i]);
    for (int i = 0; i < q; i++) scanf("%10s", typed[i]);
    count_starts(n, names, q, typed, counts);
    for (int i = 0; i < q; i++) printf("%d\n", counts[i]);
    return 0;
}

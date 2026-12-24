#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int nxt[400005][26];
static int used_by[400005];
static int made = 1;
static int pieces = 0;

/* Apply one change (kind is '+' or '-') and return the pieces in the ground after it. */
int pipe_pieces(char kind, const char* way) {
    int node = 0;
    for (const char* p = way; *p; p++) {
        int c = *p - 'a';
        if (nxt[node][c] == 0) nxt[node][c] = made++;
        node = nxt[node][c];
        if (kind == '+') {
            if (++used_by[node] == 1) pieces++;
        } else {
            if (--used_by[node] == 0) pieces--;
        }
    }
    return pieces;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int i = 0; i < q; i++) {
        char kind, way[12];
        if (scanf(" %c %10s", &kind, way) != 2) break;
        printf("%d\n", pipe_pieces(kind, way));
    }
    return 0;
}

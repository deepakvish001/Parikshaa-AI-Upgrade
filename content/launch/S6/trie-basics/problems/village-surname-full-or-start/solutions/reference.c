#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int nxt[400005][26];
static char is_end[400005];
static int used = 1;

/* One line of the register. For "ask" returns the answer, for "add" returns NULL. */
const char* answer_register(const char* kind, const char* s) {
    int ask = strcmp(kind, "ask") == 0;
    int node = 0;
    for (const char* p = s; *p; p++) {
        int c = *p - 'a';
        if (nxt[node][c] == 0) {
            if (ask) return "NONE";
            nxt[node][c] = used++;
        }
        node = nxt[node][c];
    }
    if (!ask) {
        is_end[node] = 1;
        return NULL;
    }
    return is_end[node] ? "FULL" : "START";
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int i = 0; i < q; i++) {
        char kind[5], s[12];
        if (scanf("%4s %10s", kind, s) != 2) break;
        const char* answer = answer_register(kind, s);
        if (answer) puts(answer);
    }
    return 0;
}

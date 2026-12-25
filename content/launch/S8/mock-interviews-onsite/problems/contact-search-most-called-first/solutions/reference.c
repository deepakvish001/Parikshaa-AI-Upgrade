#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Trie nodes: children, the contact ending here and the best contact below. */
static int child[500005][26], ends[500005], best[500005];
static int calls[50005];
static char names[50005][11];
static int nodes = 1, contacts = 0;

/* Handles one event. For 'F' it returns the suggestion or "-", for 'C' it returns NULL. */
const char* contact_event(char kind, const char* word) {
    int len = strlen(word), at = 0;
    if (kind == 'F') {
        for (int i = 0; i < len; i++) {
            at = child[at][word[i] - 'a'];
            if (!at) return "-";
        }
        return names[best[at]];
    }
    for (int i = 0; i < len; i++) {
        int c = word[i] - 'a';
        if (!child[at][c]) child[at][c] = nodes++;
        at = child[at][c];
    }
    if (!ends[at]) {
        ends[at] = ++contacts;
        strcpy(names[contacts], word);
    }
    int id = ends[at];
    calls[id]++;
    at = 0;
    for (int i = 0; i < len; i++) {
        at = child[at][word[i] - 'a'];
        int old = best[at];
        if (!old || calls[id] > calls[old] || (calls[id] == calls[old] && strcmp(word, names[old]) < 0))
            best[at] = id;
    }
    return NULL;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int i = 0; i < q; i++) {
        char kind, word[11];
        scanf(" %c %10s", &kind, word);
        const char* s = contact_event(kind, word);
        if (s) printf("%s ", s);
    }
    printf("\n");
    return 0;
}

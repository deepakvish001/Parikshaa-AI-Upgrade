#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int nxt[400005][26];
static int below[400005];
static int here[400005];
static int used = 1;

/* One line of the desk. "add" puts word on the chart and leaves name empty; "ask" writes the name or "-". */
void chart_names(const char* kind, const char* word, int k, char* name) {
    int node = 0;
    name[0] = '\0';
    if (strcmp(kind, "add") == 0) {
        for (const char* p = word; *p; p++) {
            int c = *p - 'a';
            if (nxt[node][c] == 0) nxt[node][c] = used++;
            node = nxt[node][c];
            below[node]++;
        }
        here[node]++;
        return;
    }
    for (const char* p = word; *p; p++) {
        node = nxt[node][*p - 'a'];
        if (node == 0) break;
    }
    if (node == 0 || k > below[node]) {
        strcpy(name, "-");
        return;
    }
    strcpy(name, word);
    int length = strlen(name);
    while (k > here[node]) {
        k -= here[node];
        for (int c = 0; c < 26; c++) {
            int child = nxt[node][c];
            if (child == 0) continue;
            if (k <= below[child]) {
                name[length++] = 'a' + c;
                name[length] = '\0';
                node = child;
                break;
            }
            k -= below[child];
        }
    }
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int i = 0; i < q; i++) {
        char kind[5], word[12], name[16];
        int k = 0;
        if (scanf("%4s %10s", kind, word) != 2) break;
        if (kind[1] == 's' && scanf("%d", &k) != 1) break;
        chart_names(kind, word, k, name);
        if (kind[1] == 's') puts(name);
    }
    return 0;
}

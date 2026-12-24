#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define NODES 480005
#define PLACES 40005
typedef struct {
    int child[NODES][26], top[NODES][3], own[NODES];
    char name[PLACES][13];
    int rides[PLACES];
    int nodes, places;
} Search;

Search* search_new(void) {
    Search* s = (Search*)calloc(1, sizeof(Search));
    s->nodes = 1;
    return s;
}

/* place numbers in top[] start at 1; 0 means empty */
int ride(Search* s, const char* place) {
    int path[13], length = 0, node = 0;
    for (; place[length]; length++) {
        int c = place[length] - 'a';
        if (!s->child[node][c]) s->child[node][c] = s->nodes++;
        node = s->child[node][c];
        path[length] = node;
    }
    if (!s->own[node]) {
        s->own[node] = ++s->places;
        strcpy(s->name[s->places], place);
    }
    int p = s->own[node], total = ++s->rides[p];
    for (int i = 0; i < length; i++) {
        int* top = s->top[path[i]];
        int list[4], size = 0, at = 0;
        for (int j = 0; j < 3; j++)
            if (top[j] && top[j] != p) list[size++] = top[j];
        while (at < size && s->rides[list[at]] > total) at++;
        for (int j = size; j > at; j--) list[j] = list[j - 1];
        list[at] = p;
        size++;
        for (int j = 0; j < 3; j++) top[j] = j < size ? list[j] : 0;
    }
    return total;
}

/* writes the names into out and returns how many */
int suggest(Search* s, const char* prefix, const char** out) {
    int node = 0, found = 0;
    for (int i = 0; prefix[i]; i++) {
        node = s->child[node][prefix[i] - 'a'];
        if (!node) return 0;
    }
    for (int j = 0; j < 3; j++)
        if (s->top[node][j]) out[found++] = s->name[s->top[node][j]];
    return found;
}

int main(void) {
    int q;
    char op, word[14];
    if (scanf("%d", &q) != 1) return 0;
    Search* s = search_new();
    while (q-- && scanf(" %c %13s", &op, word) == 2) {
        if (op == 'R') {
            printf("%d\n", ride(s, word));
        } else {
            const char* out[3];
            int found = suggest(s, word, out);
            if (!found) printf("-");
            for (int i = 0; i < found; i++) printf("%s%s", i ? " " : "", out[i]);
            printf("\n");
        }
    }
    return 0;
}

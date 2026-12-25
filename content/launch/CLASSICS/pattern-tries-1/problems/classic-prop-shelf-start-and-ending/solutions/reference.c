#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int* child;
    int* last;
    int used;
} PropShelf;

void shelf_build(PropShelf* shelf, int n, char words[][12]) {
    int total = 1;
    for (int i = 0; i < n; i++) {
        int len = (int)strlen(words[i]);
        total += (len + 1) * (len + 1) + len * (len + 1) / 2;
    }
    shelf->child = (int*)calloc((size_t)total * 27, sizeof(int));
    shelf->last = (int*)calloc(total, sizeof(int));
    shelf->used = 1;
    for (int index = 0; index < n; index++) {
        const char* word = words[index];
        int len = (int)strlen(word);
        for (int cut = 0; cut <= len; cut++) {
            char key[24];
            sprintf(key, "%s{%s", word + cut, word);
            int node = 0;
            for (int i = 0; key[i]; i++) {
                int slot = node * 27 + key[i] - 'a';
                if (!shelf->child[slot]) shelf->child[slot] = shelf->used++;
                node = shelf->child[slot];
                shelf->last[node] = index;
            }
        }
    }
}

int shelf_latest(const PropShelf* shelf, const char* start, const char* ending) {
    char key[24];
    sprintf(key, "%s{%s", ending, start);
    int node = 0;
    for (int i = 0; key[i]; i++) {
        node = shelf->child[node * 27 + key[i] - 'a'];
        if (!node) return -1;
    }
    return shelf->last[node];
}

static char words[5005][12];

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%11s", words[i]);
    PropShelf shelf;
    shelf_build(&shelf, n, words);
    while (q--) {
        char start[12], ending[12];
        scanf("%11s %11s", start, ending);
        printf("%d\n", shelf_latest(&shelf, start, ending));
    }
    return 0;
}

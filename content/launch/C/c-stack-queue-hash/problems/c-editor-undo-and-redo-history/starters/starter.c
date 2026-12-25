#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAXH 100000
#define MAXN 200005

typedef struct {
    int adds;
    char c;
} Change;

typedef struct {
    char note[MAXN];
    int len;
    int h;
    Change past[MAXH];
    int start, kept;
    Change redone[MAXH];
    int top;
} Editor;

// TODO: add your helper functions here

void addLetter(Editor *e, char c) {
    // TODO: your code here
}

void removeLetter(Editor *e) {
    // TODO: your code here
}

void undo(Editor *e) {
    // TODO: your code here
}

void redo(Editor *e) {
    // TODO: your code here
}

static Editor ed;

int main(void) {
    int q;
    if (scanf("%d %d", &ed.h, &q) != 2) return 0;
    while (q--) {
        char op, c;
        if (scanf(" %c", &op) != 1) return 0;
        if (op == 'A') {
            if (scanf(" %c", &c) != 1) return 0;
            addLetter(&ed, c);
        } else if (op == 'D') removeLetter(&ed);
        else if (op == 'U') undo(&ed);
        else if (op == 'R') redo(&ed);
        else printf("%d %c\n", ed.len, ed.len ? ed.note[ed.len - 1] : '-');
    }
    if (ed.len == 0) printf("-\n");
    else printf("%.*s\n", ed.len, ed.note);
    return 0;
}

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

static void apply(Editor *e, Change x) {
    if (x.adds) e->note[e->len++] = x.c;
    else e->len--;
}

static void remember(Editor *e, Change x) {
    if (e->kept == e->h) {
        for (int i = 1; i < e->h; i++) e->past[i - 1] = e->past[i];
        e->kept--;
    }
    e->past[e->kept++] = x;
}

void addLetter(Editor *e, char c) {
    Change x = {1, c};
    apply(e, x);
    remember(e, x);
    e->top = 0;
}

void removeLetter(Editor *e) {
    if (e->len == 0) return;
    Change x = {0, e->note[e->len - 1]};
    apply(e, x);
    remember(e, x);
    e->top = 0;
}

void undo(Editor *e) {
    if (e->kept == 0) return;
    e->kept--;
    Change x = e->past[(e->start + e->kept) % e->h];
    Change back = {!x.adds, x.c};
    apply(e, back);
    e->redone[e->top++] = x;
}

void redo(Editor *e) {
    if (e->top == 0) return;
    Change x = e->redone[--e->top];
    apply(e, x);
    remember(e, x);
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

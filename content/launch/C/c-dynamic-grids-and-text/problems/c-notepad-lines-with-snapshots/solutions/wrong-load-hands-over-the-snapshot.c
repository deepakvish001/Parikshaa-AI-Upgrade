#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { char *s; int len; int cap; } Line;
typedef struct { Line *lines; int n; int cap; } Text;

static void *need(void *p) {
    if (!p) exit(1);
    return p;
}

void appendWord(Text *t, int at, const char *word) {
    Line *l = &t->lines[at];
    int add = (int)strlen(word);
    if (l->len + add + 1 > l->cap) {
        int cap = (l->len + add + 1) * 2;
        char *bigger = need(malloc(cap));
        memcpy(bigger, l->s, l->len + 1);
        l->s = bigger;
        l->cap = cap;
    }
    memcpy(l->s + l->len, word, add + 1);
    l->len += add;
}

void insertLine(Text *t, int at, const char *word) {
    if (t->n == t->cap) {
        int cap = t->cap ? t->cap * 2 : 2;
        Line *bigger = need(malloc(cap * sizeof *bigger));
        if (t->n) memcpy(bigger, t->lines, t->n * sizeof *bigger);
        t->lines = bigger;
        t->cap = cap;
    }
    for (int i = t->n; i > at; i--) t->lines[i] = t->lines[i - 1];
    int len = (int)strlen(word);
    Line line = {need(malloc(len + 1)), len, len + 1};
    memcpy(line.s, word, len + 1);
    t->lines[at] = line;
    t->n++;
}

void deleteLine(Text *t, int at) {

    for (int i = at; i + 1 < t->n; i++) t->lines[i] = t->lines[i + 1];
    t->n--;
}

void freeText(Text *t) {

    t->lines = NULL;
    t->n = 0;
    t->cap = 0;
}

Text copyText(const Text *t) {
    Text copy = {NULL, t->n, t->n};
    if (t->n == 0) return copy;
    copy.lines = need(malloc(t->n * sizeof *copy.lines));
    for (int i = 0; i < t->n; i++) {
        int len = t->lines[i].len;
        Line line = {need(malloc(len + 1)), len, len + 1};
        memcpy(line.s, t->lines[i].s, len + 1);
        line.s[len] = '\0';
        copy.lines[i] = line;
    }
    return copy;
}

void restoreText(Text *t, const Text *snap) {
    *t = *snap;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    Text text = {NULL, 0, 0};
    Text saved[50];
    int saves = 0;
    char cmd[16], word[32];
    while (q--) {
        if (scanf("%15s", cmd) != 1) break;
        if (strcmp(cmd, "save") == 0) {
            if (saves < 50) saved[saves++] = copyText(&text);
            continue;
        }
        int i;
        if (scanf("%d", &i) != 1) break;
        int hasWord = strcmp(cmd, "insert") == 0 || strcmp(cmd, "type") == 0;
        if (hasWord && scanf("%31s", word) != 1) break;
        int limit = cmd[0] == 'l' ? saves : cmd[0] == 'i' ? text.n + 1 : text.n;
        if (i > limit) {
            printf("no\n");
        } else if (cmd[0] == 'i') {
            insertLine(&text, i - 1, word);
        } else if (cmd[0] == 't') {
            appendWord(&text, i - 1, word);
        } else if (cmd[0] == 'd') {
            deleteLine(&text, i - 1);
        } else if (cmd[0] == 'l') {
            restoreText(&text, &saved[i - 1]);
        } else {
            const char *s = text.lines[i - 1].s;
            int len = (int)strlen(s);
            printf("%d %s\n", len, s + (len > 10 ? len - 10 : 0));
        }
        memset(word, '#', 31);
        word[31] = '\0';
    }
    printf("text %d\n", text.n);
    for (int i = 0; i < text.n; i++) printf("%s\n", text.lines[i].s);
    freeText(&text);
    for (int k = 0; k < saves; k++) freeText(&saved[k]);
    return 0;
}

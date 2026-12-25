#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { char *s; int len; int cap; } Line;
typedef struct { Line *lines; int n; int cap; } Text;

// TODO: write the six functions
void insertLine(Text *t, int at, const char *word) {}
void appendWord(Text *t, int at, const char *word) {}
void deleteLine(Text *t, int at) {}
Text copyText(const Text *t) { return *t; }
void restoreText(Text *t, const Text *snap) {}
void freeText(Text *t) {}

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

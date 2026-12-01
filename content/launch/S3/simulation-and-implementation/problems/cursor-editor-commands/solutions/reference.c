#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *nxt, *prv;

static void link_after(int a, int x) {
    int b = nxt[a];
    prv[x] = a;
    nxt[x] = b;
    nxt[a] = x;
    prv[b] = x;
}

static void unlink_node(int x) {
    int a = prv[x], b = nxt[x];
    nxt[a] = b;
    prv[b] = a;
}

int main(void) {
    int k;
    if (scanf("%d", &k) != 1) return 0;
    char *keys = malloc((size_t)k + 2);
    if (scanf("%s", keys) != 1) return 0;
    k = (int)strlen(keys);
    nxt = calloc((size_t)k + 1, sizeof(int));
    prv = calloc((size_t)k + 1, sizeof(int));
    char *ch = malloc((size_t)k + 1);
    int cur = 0, used = 0;
    for (int i = 0; i < k; i++) {
        char key = keys[i];
        if (key >= 'a') {
            ch[++used] = key;
            link_after(cur, used);
            cur = used;
        } else if (key == 'L') {
            if (cur != 0) cur = prv[cur];
        } else if (key == 'R') {
            if (nxt[cur] != 0) cur = nxt[cur];
        } else if (key == 'B') {
            if (cur != 0) {
                unlink_node(cur);
                cur = prv[cur];
            }
        } else if (key == 'D') {
            if (nxt[cur] != 0) unlink_node(nxt[cur]);
        } else if (key == 'H') {
            cur = 0;
        } else {
            cur = prv[0];
        }
    }
    char *text = malloc((size_t)k + 8);
    size_t len = 0;
    for (int x = nxt[0]; x != 0; x = nxt[x]) text[len++] = ch[x];
    if (len == 0) {
        strcpy(text, "EMPTY");
        len = 5;
    }
    text[len++] = '\n';
    fwrite(text, 1, len, stdout);
    return 0;
}

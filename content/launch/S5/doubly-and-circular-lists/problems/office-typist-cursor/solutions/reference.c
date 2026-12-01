#include <stdio.h>
#include <string.h>

/* The text is a doubly linked list in an array pool with two sentinels:
   node 0 is HEAD (before the first letter) and node 1 is TAIL (after the last letter).
   cur is the node just LEFT of the cursor (HEAD when the cursor is at the start). */
#define HEAD 0
#define TAIL 1
#define MAXN 200005
static char ch[MAXN];
static int prv[MAXN], nxt[MAXN];
static int used = 2;
static int cur = HEAD;
static char text[MAXN];

void insert_char(char c) {
    /* Put a new node between cur and the node after it; the cursor moves past it. */
    int node = used++;
    ch[node] = c;
    int after = nxt[cur];
    prv[node] = cur;
    nxt[node] = after;
    nxt[cur] = node;
    prv[after] = node;
    cur = node;
}

void backspace(void) {
    /* Remove the node left of the cursor, if there is one (cur is not HEAD). */
    if (cur == HEAD) return;
    int before = prv[cur];
    int after = nxt[cur];
    nxt[before] = after;
    prv[after] = before;
    cur = before;
}

void move_left(void) {
    if (cur != HEAD) cur = prv[cur];
}

void move_right(void) {
    if (nxt[cur] != TAIL) cur = nxt[cur];
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    prv[HEAD] = -1;
    nxt[HEAD] = TAIL;
    prv[TAIL] = HEAD;
    nxt[TAIL] = -1;
    char cmd[4], c[4];
    for (int i = 0; i < n; i++) {
        scanf("%3s", cmd);
        if (cmd[0] == 'I') {
            scanf("%3s", c);
            insert_char(c[0]);
        } else if (cmd[0] == 'B') {
            backspace();
        } else if (cmd[0] == 'L') {
            move_left();
        } else {
            move_right();
        }
    }
    int len = 0;
    for (int k = nxt[HEAD]; k != TAIL; k = nxt[k]) text[len++] = ch[k];
    text[len] = '\0';
    puts(len == 0 ? "EMPTY" : text);
    return 0;
}

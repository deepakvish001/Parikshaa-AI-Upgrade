#include <stdio.h>

#define MAXQ 200005

/* buf[0..size-1] is the text; cells beyond keep their old letters for undo of a delete. */
static char buf[MAXQ];
static int size = 0;
/* Edits: kind 'T' (typed, covered) or 'D' (count), on two array stacks. */
static char u_kind[MAXQ], u_typed[MAXQ], u_cov[MAXQ];
static int u_cnt[MAXQ], u_top = 0;
static char r_kind[MAXQ], r_typed[MAXQ], r_cov[MAXQ];
static int r_cnt[MAXQ], r_top = 0;

static char put(char c) {
    char old = buf[size];
    buf[size++] = c;
    return old;
}

static void push_undo(char kind, char typed, char cov, int cnt) {
    u_kind[u_top] = kind; u_typed[u_top] = typed; u_cov[u_top] = cov; u_cnt[u_top] = cnt; u_top++;
}

static void type_char(char c) {
    char old = put(c);
    push_undo('T', c, old, 0);
    r_top = 0;
}

static void delete_last(long long k) {
    int d = k < size ? (int)k : size;
    if (d == 0) return;
    size -= d;
    push_undo('D', 0, 0, d);
    r_top = 0;
}

static void undo(void) {
    if (u_top == 0) return;
    u_top--;
    if (u_kind[u_top] == 'T') {
        size--;
        buf[size] = u_cov[u_top];
    } else {
        size += u_cnt[u_top];
    }
    r_kind[r_top] = u_kind[u_top]; r_typed[r_top] = u_typed[u_top]; r_cov[r_top] = u_cov[u_top]; r_cnt[r_top] = u_cnt[u_top];
    r_top++;
}

static void redo(void) {
    if (r_top == 0) return;
    r_top--;
    if (r_kind[r_top] == 'T') put(r_typed[r_top]);
    else size -= r_cnt[r_top];
    push_undo(r_kind[r_top], r_typed[r_top], r_cov[r_top], r_cnt[r_top]);
}

static char char_at(long long p) {
    if (p > size) return '-';
    return buf[p - 1];
}

int main(void) {
    int q;
    char cmd[4], ch[4];
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        scanf("%3s", cmd);
        if (cmd[0] == 'T') {
            scanf("%3s", ch);
            type_char(ch[0]);
        } else if (cmd[0] == 'D') {
            long long k;
            scanf("%lld", &k);
            delete_last(k);
        } else if (cmd[0] == 'U') {
            undo();
        } else if (cmd[0] == 'R') {
            redo();
        } else {
            long long p;
            scanf("%lld", &p);
            printf("%c\n", char_at(p));
        }
    }
    return 0;
}

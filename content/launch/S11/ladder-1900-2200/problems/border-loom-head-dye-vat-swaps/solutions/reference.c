#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const char* NAMES[6] = {"RGB", "RBG", "GRB", "GBR", "BRG", "BGR"};

typedef struct {
    unsigned char f[6][8];
    int tag;
} Node;

static Node tree[140000];
static int perm[6][3], after6[6][6], states;
static const int (*table_of)[3];
static const char* word_of;

static void pull(int v) {
    for (int p = 0; p < 6; p++)
        for (int x = 0; x < states; x++) tree[v].f[p][x] = tree[2 * v + 1].f[p][tree[2 * v].f[p][x]];
}

static void paint(int v, int p) {
    Node old = tree[v];
    for (int i = 0; i < 6; i++) memcpy(tree[v].f[i], old.f[after6[i][p]], 8);
    tree[v].tag = after6[p][old.tag];
}

static void push(int v) {
    if (tree[v].tag) {
        paint(2 * v, tree[v].tag);
        paint(2 * v + 1, tree[v].tag);
        tree[v].tag = 0;
    }
}

static void build(int v, int lo, int hi) {
    if (lo == hi) {
        int c = word_of[lo] == 'R' ? 0 : word_of[lo] == 'G' ? 1 : 2;
        for (int p = 0; p < 6; p++)
            for (int x = 0; x < states; x++) tree[v].f[p][x] = table_of[x][perm[p][c]];
        return;
    }
    int mid = (lo + hi) / 2;
    build(2 * v, lo, mid);
    build(2 * v + 1, mid + 1, hi);
    pull(v);
}

static void update(int v, int lo, int hi, int l, int r, int p) {
    if (r < lo || hi < l) return;
    if (l <= lo && hi <= r) {
        paint(v, p);
        return;
    }
    push(v);
    int mid = (lo + hi) / 2;
    update(2 * v, lo, mid, l, r, p);
    update(2 * v + 1, mid + 1, hi, l, r, p);
    pull(v);
}

static int walk(int v, int lo, int hi, int l, int r, int x) {
    if (r < lo || hi < l) return x;
    if (l <= lo && hi <= r) return tree[v].f[0][x];
    push(v);
    int mid = (lo + hi) / 2;
    x = walk(2 * v, lo, mid, l, r, x);
    return walk(2 * v + 1, mid + 1, hi, l, r, x);
}

typedef struct {
    int kind, l, r;
    char last[4];
} Order;

/* table[x] holds the next state on R, G and B. Writes the answers and returns how many. */
int run_head(int s, const int table[][3], const char* border, int q, const Order* orders, int* answers) {
    for (int p = 0; p < 6; p++)
        for (int c = 0; c < 3; c++) perm[p][c] = NAMES[p][c] == 'R' ? 0 : NAMES[p][c] == 'G' ? 1 : 2;
    for (int a = 0; a < 6; a++)
        for (int b = 0; b < 6; b++)
            for (int p = 0; p < 6; p++) {
                int ok = 1;
                for (int c = 0; c < 3; c++) ok = ok && perm[p][c] == perm[a][perm[b][c]];
                if (ok) after6[a][b] = p;
            }
    states = s;
    table_of = table;
    word_of = border;
    int n = strlen(border), got = 0;
    build(1, 0, n - 1);
    for (int i = 0; i < q; i++) {
        int l = orders[i].l - 1, r = orders[i].r - 1;
        if (orders[i].kind == 1) {
            int p = 0;
            while (strcmp(orders[i].last, NAMES[p])) p++;
            update(1, 0, n - 1, l, r, p);
        } else {
            answers[got++] = walk(1, 0, n - 1, l, r, atoi(orders[i].last));
        }
    }
    return got;
}

int main(void) {
    int n, q, s;
    if (scanf("%d %d %d", &n, &q, &s) != 3) return 0;
    static int table[8][3];
    for (int x = 0; x < s; x++) scanf("%d %d %d", &table[x][0], &table[x][1], &table[x][2]);
    static char border[30005];
    scanf("%30004s", border);
    static Order orders[30000];
    static int answers[30000];
    for (int i = 0; i < q; i++)
        scanf("%d %d %d %3s", &orders[i].kind, &orders[i].l, &orders[i].r, orders[i].last);
    int got = run_head(s, (const int (*)[3])table, border, q, orders, answers);
    for (int i = 0; i < got; i++) printf("%d\n", answers[i]);
    return 0;
}

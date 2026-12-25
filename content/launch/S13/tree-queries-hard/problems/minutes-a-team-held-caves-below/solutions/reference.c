#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *top, *pos;  // of a cave: the head of its heavy chain, its place; a part below is a range of places
static int *mark;  // 16 places in each number: does a piece start here?
static int *until, *team;  // of the start of a piece: its last place, and whose it is (0: nobody's)
static int *kind, *from, *to, *when, *who;  // the news: 1 won, -1 lost, 0 a question; the places, the minute, the question
static int *first, *last, *after;  // the news of one team as a list in the order of time
static int news, caves;
static long long *tree;  // 4 numbers a cell: steps of the rate and of what is paid, alone and times the place

void note(int c, int s, int i, int j, int t, int w) {
    news++;
    kind[news] = s;
    from[news] = i;
    to[news] = j;
    when[news] = t;
    who[news] = w;
    if (first[c] == 0) {
        first[c] = news;
    } else {
        after[last[c]] = news;
    }
    last[c] = news;
}

// The start of the piece in which place i lies.
int pieceAt(int i) {
    int w = i >> 4;
    int bits = mark[w] & ((2 << (i & 15)) - 1);
    while (bits == 0) {
        w--;
        bits = mark[w];
    }
    int b = 15;
    while ((bits >> b) == 0) b--;
    return 16 * w + b;
}

// Team c takes the places i..j of one chain at minute t.
void take(int i, int j, int c, int t) {
    int x = pieceAt(i);
    if (x < i) {
        until[i] = until[x];
        team[i] = team[x];
        until[x] = i - 1;
        mark[i >> 4] |= 1 << (i & 15);
    }
    x = i;
    while (x <= j) {
        int e = until[x];
        if (e > j) {
            until[j + 1] = e;
            team[j + 1] = team[x];
            mark[(j + 1) >> 4] |= 1 << ((j + 1) & 15);
            e = j;
        }
        if (team[x] > 0) note(team[x], -1, x, e, t, 0);
        if (x > i) mark[x >> 4] ^= 1 << (x & 15);
        x = e + 1;
    }
    until[i] = j;
    team[i] = c;
    note(c, 1, i, j, t, 0);
}

void put(int i, long long s, long long t) {
    long long at = i;
    for (; i <= caves; i += i & -i) {
        tree[4 * i] += s;
        tree[4 * i + 1] += s * at;
        tree[4 * i + 2] += s * t;
        tree[4 * i + 3] += s * t * at;
    }
}

// The cave-minutes of the places 1..k at minute t.
long long upTo(int k, long long t) {
    long long rate = 0, rateAt = 0, paid = 0, paidAt = 0;
    for (int i = k; i > 0; i &= i - 1) {
        rate += tree[4 * i];
        rateAt += tree[4 * i + 1];
        paid += tree[4 * i + 2];
        paidAt += tree[4 * i + 3];
    }
    return t * ((k + 1) * rate - rateAt) - ((k + 1) * paid - paidAt);
}

// p[i] is the cave from which cave i was dug. ops[i] is {1, t, u, v, c} or {2, t, v, c}.
// Writes the answers in order and returns how many there are.
int cave_minutes(int n, const int* p, int q, int (*ops)[5], long long* answers) {
    int count = 0;
    caves = n;
    int* under = (int*)calloc(n + 1, sizeof(int));
    int* heavy = (int*)calloc(n + 1, sizeof(int));
    int* free = (int*)calloc(n + 1, sizeof(int));
    int* len = (int*)calloc(n + 1, sizeof(int));
    top = (int*)calloc(n + 1, sizeof(int));
    pos = (int*)calloc(n + 1, sizeof(int));
    for (int v = n; v > 0; v--) {
        under[v]++;
        if (v > 1) under[p[v]] += under[v];
    }
    for (int v = 2; v <= n; v++) {
        if (heavy[p[v]] == 0 || under[v] > under[heavy[p[v]]]) heavy[p[v]] = v;
    }
    pos[1] = 1;
    for (int v = 1; v <= n; v++) {
        if (v > 1 && heavy[p[v]] == v) {
            top[v] = top[p[v]];
        } else {
            top[v] = v;
            if (v > 1) {
                pos[v] = free[p[v]];
                free[p[v]] += under[v];
            }
        }
        len[top[v]]++;
        if (heavy[v] != 0) {
            pos[heavy[v]] = pos[v] + 1;
            free[v] = pos[v] + 1 + under[heavy[v]];
        }
    }
    mark = (int*)calloc((n >> 4) + 1, sizeof(int));
    until = (int*)calloc(n + 2, sizeof(int));
    team = (int*)calloc(n + 2, sizeof(int));
    for (int v = 1; v <= n; v++) {
        if (top[v] != v) continue;
        until[pos[v]] = pos[v] + len[v] - 1;
        mark[pos[v] >> 4] |= 1 << (pos[v] & 15);
    }
    int most = q + 1;  // a takeover on one chain makes at most 3 pieces, and each piece is lost once
    for (int t = 0; t < q; t++) {
        if (ops[t][0] == 2) continue;
        int u = ops[t][2], v = ops[t][3];
        most += 4;
        while (top[u] != top[v]) {
            if (top[u] > top[v]) {
                u = p[top[u]];
            } else {
                v = p[top[v]];
            }
            most += 4;
        }
    }
    kind = (int*)calloc(most, sizeof(int));
    from = (int*)calloc(most, sizeof(int));
    to = (int*)calloc(most, sizeof(int));
    when = (int*)calloc(most, sizeof(int));
    who = (int*)calloc(most, sizeof(int));
    after = (int*)calloc(most, sizeof(int));
    first = (int*)calloc(n + 1, sizeof(int));
    last = (int*)calloc(n + 1, sizeof(int));
    news = 0;
    int asked = 0;
    for (int i = 0; i < q; i++) {
        int t = ops[i][1], u = ops[i][2], v = ops[i][3], c = ops[i][4];
        if (ops[i][0] == 1) {
            while (top[u] != top[v]) {
                if (top[u] < top[v]) {
                    int w = u;
                    u = v;
                    v = w;
                }
                take(pos[top[u]], pos[u], c, t);
                u = p[top[u]];
            }
            int low = pos[u] < pos[v] ? pos[u] : pos[v];
            take(low, pos[u] + pos[v] - low, c, t);
        } else {
            note(v, 0, pos[u], pos[u] + under[u] - 1, t, asked);
            asked++;
        }
    }
    tree = (long long*)calloc(4 * n + 4, sizeof(long long));
    long long* result = (long long*)calloc(asked, sizeof(long long));
    for (int c = 1; c <= n; c++) {
        for (int e = first[c]; e != 0; e = after[e]) {
            if (kind[e] != 0) {
                put(from[e], kind[e], when[e]);
                put(to[e] + 1, -kind[e], when[e]);
            } else {
                result[who[e]] = upTo(to[e], when[e]) - upTo(from[e] - 1, when[e]);
            }
        }
        for (int e = first[c]; e != 0; e = after[e]) {  // clean the tree for the next team
            if (kind[e] == 0) continue;
            put(from[e], -kind[e], when[e]);
            put(to[e] + 1, kind[e], when[e]);
        }
    }
    for (int i = 0; i < asked; i++) answers[count++] = result[i];
    return count;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* p = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &p[i]);
    const int need[] = {0, 5, 4};  // how many numbers a line of each kind has
    int (*ops)[5] = calloc(q, sizeof(*ops));
    for (int i = 0; i < q; i++) {
        scanf("%d", &ops[i][0]);
        for (int j = 1; j < need[ops[i][0]]; j++) scanf("%d", &ops[i][j]);
    }
    long long* answers = (long long*)calloc(q, sizeof(long long));
    int count = cave_minutes(n, p, q, ops, answers);
    for (int i = 0; i < count; i++) printf("%lld\n", answers[i]);
    return 0;
}

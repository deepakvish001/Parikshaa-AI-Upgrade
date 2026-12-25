#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *up, *heavy, *top, *place;  // of a cave: where it was dug from, the next cave of its chain, the head of its chain, its place there
static int *base, *width, *lane;  // of a head: where its tree starts, its leaves; of a leaf: its cave
static int *many, *side, *seat;  // of a cave: how many side caves it has, where their contest starts; of a side cave: its seat
static long long *win;  // the contests of the side caves: the winner of cave v is at side[v] + 1
static long long *lead, *extra;  // of a block: its smallest lead, and what was added to the whole block
static long long step;  // a key is pull * step - number, so a larger key is the cave that the smoke prefers

void pullUp(int b, int x) {
    long long near = lead[b + 2 * x], other = lead[b + 2 * x + 1];
    lead[b + x] = (near < other ? near : other) + extra[b + x];
}

// The leads at the places i..j of the chain with head h grow by x.
void addLead(int h, int i, int j, long long x) {
    int b = base[h], l = width[h] + i, r = width[h] + j;
    int lo = l >> 1, hi = r >> 1;
    while (l <= r) {
        if ((l & 1) == 1) {
            lead[b + l] += x;
            extra[b + l] += x;
            l++;
        }
        if ((r & 1) == 0) {
            lead[b + r] += x;
            extra[b + r] += x;
            r--;
        }
        l >>= 1;
        r >>= 1;
    }
    while (lo > 0) {
        pullUp(b, lo);
        if (hi != lo) pullUp(b, hi);
        lo >>= 1;
        hi >>= 1;
    }
}

// The key of the side cave c grows by x.
void changeSide(int c, long long x) {
    int v = up[c];
    int s = side[v], i = many[v] + seat[c];
    long long before = win[s + 1];
    win[s + i] += x;
    for (i >>= 1; i > 0; i >>= 1) {
        long long one = win[s + 2 * i], two = win[s + 2 * i + 1];
        win[s + i] = one > two ? one : two;
    }
    if (win[s + 1] != before) addLead(top[v], place[v], place[v], before - win[s + 1]);
}

// All keys at the places i..j of the chain with head h grow by x.
void change(int h, int i, int j, long long x) {
    int start = i > 0 ? i - 1 : 0;
    if (start < j) addLead(h, start, j - 1, x);
    if (i == 0 && h != 1) changeSide(h, x);
}

int stopOf(int v) {
    while (1) {
        int b = base[top[v]], size = width[top[v]];
        int x = size + place[v];
        long long above = 0;  // what was added to the blocks around block x
        for (int y = x >> 1; y > 0; y >>= 1) above += extra[b + y];
        while (lead[b + x] + above >= 0) {  // go right to a block with a negative lead
            while ((x & 1) == 1) {
                x >>= 1;
                above -= extra[b + x];
            }
            x++;
        }
        while (x < size) {  // and to its first cave with a negative lead
            above += extra[b + x];
            x *= 2;
            if (lead[b + x] + above >= 0) x++;
        }
        v = lane[b + x];
        if (heavy[v] == 0) return v;
        long long rest = win[side[v] + 1] % step;
        v = (int)(rest > 0 ? step - rest : -rest);
    }
}

// p[i] is the cave from which cave i was dug, a[i] its pull at the start. ops[i] is {1, u, v, x}, {2, v, x} or {3, v}.
// Writes the answers in order and returns how many there are.
int smoke_stops(int n, const int* p, const int* a, int q, int (*ops)[5], int* answers) {
    int count = 0;
    step = n + 1;
    long long far = 4000000000000000LL;
    int* under = (int*)calloc(n + 1, sizeof(int));
    int* len = (int*)calloc(n + 1, sizeof(int));
    up = (int*)calloc(n + 1, sizeof(int));
    heavy = (int*)calloc(n + 1, sizeof(int));
    top = (int*)calloc(n + 1, sizeof(int));
    place = (int*)calloc(n + 1, sizeof(int));
    base = (int*)calloc(n + 1, sizeof(int));
    width = (int*)calloc(n + 1, sizeof(int));
    many = (int*)calloc(n + 1, sizeof(int));
    side = (int*)calloc(n + 1, sizeof(int));
    seat = (int*)calloc(n + 1, sizeof(int));
    for (int v = n; v > 0; v--) {
        under[v]++;
        if (v > 1) {
            up[v] = p[v];
            under[p[v]] += under[v];
        }
    }
    for (int v = 2; v <= n; v++) {
        if (heavy[p[v]] == 0 || under[v] > under[heavy[p[v]]]) heavy[p[v]] = v;
    }
    for (int v = 1; v <= n; v++) {
        if (v > 1 && heavy[p[v]] == v) {
            top[v] = top[p[v]];
            place[v] = place[p[v]] + 1;
        } else {
            top[v] = v;
            if (v > 1) seat[v] = many[p[v]]++;
        }
        len[top[v]]++;
    }
    int cells = 0, seats = 0;
    for (int v = 1; v <= n; v++) {
        side[v] = seats;
        seats += 2 * many[v];
        if (top[v] != v) continue;
        width[v] = 1;
        while (width[v] < len[v]) width[v] *= 2;
        base[v] = cells;
        cells += 2 * width[v];
    }
    win = (long long*)calloc(seats + 2, sizeof(long long));
    lead = (long long*)calloc(cells, sizeof(long long));
    extra = (long long*)calloc(cells, sizeof(long long));
    lane = (int*)calloc(cells, sizeof(int));
    for (int i = 0; i < cells; i++) lead[i] = far;
    for (int v = 2; v <= n; v++) {
        if (top[v] == v) win[side[p[v]] + many[p[v]] + seat[v]] = a[v] * step - v;
    }
    for (int v = 1; v <= n; v++) {
        int s = side[v], x = base[top[v]] + width[top[v]] + place[v];
        for (int i = many[v] - 1; i > 0; i--) win[s + i] = win[s + 2 * i] > win[s + 2 * i + 1] ? win[s + 2 * i] : win[s + 2 * i + 1];
        lane[x] = v;
        if (heavy[v] == 0) {
            lead[x] = -far;  // the smoke stops here at the latest
        } else if (many[v] > 0) {
            lead[x] = a[heavy[v]] * step - heavy[v] - win[s + 1];
        }
    }
    for (int v = 1; v <= n; v++) {
        if (top[v] != v) continue;
        for (int x = width[v] - 1; x > 0; x--) pullUp(base[v], x);
    }
    for (int t = 0; t < q; t++) {
        int u = ops[t][1], v = ops[t][2];
        if (ops[t][0] == 1) {
            long long x = ops[t][3] * step;
            while (top[u] != top[v]) {
                if (top[u] < top[v]) {
                    int w = u;
                    u = v;
                    v = w;
                }
                change(top[u], 0, place[u], x);
                u = up[top[u]];
            }
            int i = place[u] < place[v] ? place[u] : place[v];
            change(top[u], i, place[u] + place[v] - i, x);
        } else if (ops[t][0] == 2) {
            change(top[u], place[u], place[u], v * step);
        } else {
            answers[count++] = stopOf(u);
        }
    }
    return count;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* p = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &p[i]);
    int* a = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &a[i]);
    const int need[] = {0, 4, 3, 2};  // how many numbers a line of each kind has
    int (*ops)[5] = calloc(q, sizeof(*ops));
    for (int i = 0; i < q; i++) {
        scanf("%d", &ops[i][0]);
        for (int j = 1; j < need[ops[i][0]]; j++) scanf("%d", &ops[i][j]);
    }
    int* answers = (int*)calloc(q, sizeof(int));
    int count = smoke_stops(n, p, a, q, ops, answers);
    for (int i = 0; i < count; i++) printf("%d\n", answers[i]);
    return 0;
}

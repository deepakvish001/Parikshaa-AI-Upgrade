#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int l, r;
    unsigned pri;
    int flag;
    long long first, step, run, size, total;
} Node;
static Node T[40005];
static int used = 0;
static unsigned state = 2463534242u;

static int make(long long a, long long d, long long c) {
    state ^= state << 13;
    state ^= state >> 17;
    state ^= state << 5;
    Node x = {0, 0, state, 0, a, d, c, c, c * a + d / 2 * c * (c - 1)};
    T[++used] = x;
    return used;
}
static void flip(int t) {
    if (!t) return;
    Node* x = &T[t];
    x->flag ^= 1;
    int y = x->l;
    x->l = x->r;
    x->r = y;
    x->first += x->step * (x->run - 1);
    x->step = -x->step;
}
static void push(int t) {
    if (T[t].flag) {
        flip(T[t].l);
        flip(T[t].r);
        T[t].flag = 0;
    }
}
static void pull(int t) {
    Node* x = &T[t];
    x->size = T[x->l].size + T[x->r].size + x->run;
    x->total = T[x->l].total + T[x->r].total + x->run * x->first + x->step / 2 * x->run * (x->run - 1);
}
static int join(int a, int b) {
    if (!a) return b;
    if (!b) return a;
    if (T[a].pri < T[b].pri) {
        push(a);
        T[a].r = join(T[a].r, b);
        pull(a);
        return a;
    }
    push(b);
    T[b].l = join(a, T[b].l);
    pull(b);
    return b;
}
static void cut(int t, long long k, int* x, int* y) {
    if (!t) {
        *x = *y = 0;
        return;
    }
    push(t);
    long long before = T[T[t].l].size;
    if (k <= before) {
        cut(T[t].l, k, x, &T[t].l);
        pull(t);
        *y = t;
        return;
    }
    if (k >= before + T[t].run) {
        cut(T[t].r, k - before - T[t].run, &T[t].r, y);
        pull(t);
        *x = t;
        return;
    }
    long long at = k - before;
    int tail = make(T[t].first + T[t].step * at, T[t].step, T[t].run - at);
    T[t].run = at;
    int rest = T[t].r;
    T[t].r = 0;
    pull(t);
    *x = t;
    *y = join(tail, rest);
}
/* actions holds q triples. Writes the answers and returns how many there are. */
int sunny_sums(int n, int q, const int* actions, long long* answers) {
    int root[2];
    root[0] = make(1, 2, (n + 1) / 2);
    root[1] = n > 1 ? make(2, 2, n / 2) : 0;
    int done = 0;
    for (int i = 0; i < q; i++) {
        int kind = actions[3 * i], l = actions[3 * i + 1], r = actions[3 * i + 2];
        long long lo[2] = {l / 2, (l - 1) / 2}, hi[2] = {(r + 1) / 2, r / 2};
        int head[2], mid[2], tail[2], rest;
        for (int side = 0; side < 2; side++) {
            cut(root[side], lo[side], &head[side], &rest);
            cut(rest, hi[side] - lo[side], &mid[side], &tail[side]);
        }
        if (kind == 1) {
            flip(mid[0]);
            flip(mid[1]);
        }
        if (kind == 2 || (kind == 1 && (r - l + 1) % 2 == 0)) {
            int x = mid[0];
            mid[0] = mid[1];
            mid[1] = x;
        }
        if (kind == 3) answers[done++] = T[mid[l % 2 ? 0 : 1]].total;
        for (int side = 0; side < 2; side++) root[side] = join(head[side], join(mid[side], tail[side]));
    }
    return done;
}

int main(void) {
    static int actions[24005];
    static long long answers[8005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < 3 * q; i++) scanf("%d", &actions[i]);
    int count = sunny_sums(n, q, actions, answers);
    for (int i = 0; i < count; i++) printf("%lld\n", answers[i]);
    return 0;
}

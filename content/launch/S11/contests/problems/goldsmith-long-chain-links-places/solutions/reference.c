#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define CAP 400000
static int L[CAP], R[CAP], P[CAP], start_[CAP], len_[CAP], total_[CAP], turned_[CAP], lazy_[CAP];
static unsigned pri[CAP];
static int cnt = 0;
static unsigned seed = 2463534242u;

static int make(int s, int c) {
    int t = ++cnt;
    seed ^= seed << 13;
    seed ^= seed >> 17;
    seed ^= seed << 5;
    pri[t] = seed;
    start_[t] = s;
    len_[t] = total_[t] = c;
    return t;
}

static void pull(int t) {
    total_[t] = total_[L[t]] + total_[R[t]] + len_[t];
    P[L[t]] = t;
    P[R[t]] = t;
}

static void push_down(int t) {
    if (lazy_[t]) {
        int a = L[t], b = R[t];
        L[t] = b;
        R[t] = a;
        turned_[t] ^= 1;
        lazy_[a] ^= 1;
        lazy_[b] ^= 1;
        lazy_[t] = 0;
    }
}

static int join(int a, int b) {
    if (!a) return b;
    if (!b) return a;
    if (pri[a] < pri[b]) {
        push_down(a);
        R[a] = join(R[a], b);
        pull(a);
        return a;
    }
    push_down(b);
    L[b] = join(a, L[b]);
    pull(b);
    return b;
}

static void split(int t, int k, int* x, int* y) {
    if (!t) {
        *x = *y = 0;
        return;
    }
    push_down(t);
    int before = total_[L[t]];
    if (k <= before) {
        int mid;
        split(L[t], k, x, &mid);
        L[t] = mid;
        pull(t);
        *y = t;
    } else if (k >= before + len_[t]) {
        int mid;
        split(R[t], k - before - len_[t], &mid, y);
        R[t] = mid;
        pull(t);
        *x = t;
    } else {
        int o = k - before, rest = len_[t] - o, other;
        if (turned_[t]) {
            other = make(start_[t], rest);
            start_[t] += rest;
        } else {
            other = make(start_[t] + o, rest);
        }
        turned_[other] = turned_[t];
        len_[t] = o;
        int tail = R[t];
        R[t] = 0;
        pull(t);
        *x = t;
        *y = join(other, tail);
    }
}

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

/* Order i is o[4i..4i+3] = {type, a, b, c}. Writes the answers to types 3 and 4 and returns how many. */
int chain_answers(int n, int q, const int* o, int* answers) {
    int* asked = (int*)malloc((q + 1) * sizeof(int));
    int* node = (int*)malloc((q + 1) * sizeof(int));
    int m = 0, u = 0;
    for (int i = 0; i < q; i++)
        if (o[4 * i] == 4) asked[m++] = o[4 * i + 1];
    qsort(asked, m, sizeof(int), by_value);
    for (int i = 0; i < m; i++)
        if (!u || asked[u - 1] != asked[i]) asked[u++] = asked[i];
    int root = 0, count = 0;
    long long at = 1;
    for (int i = 0; i < u; i++) {
        int x = asked[i];
        if (x > at) root = join(root, make((int)at, (int)(x - at)));
        node[i] = make(x, 1);
        root = join(root, node[i]);
        at = (long long)x + 1;
    }
    if (at <= n) root = join(root, make((int)at, (int)(n - at + 1)));
    for (int i = 0; i < q; i++) {
        const int* r = o + 4 * i;
        if (r[0] == 1 || r[0] == 2) {
            int a, b, c, rest;
            split(root, r[1] - 1, &a, &rest);
            split(rest, r[2] - r[1] + 1, &b, &c);
            if (r[0] == 1) {
                lazy_[b] ^= 1;
                root = join(join(a, b), c);
            } else {
                int e, f;
                split(join(a, c), r[3] - 1, &e, &f);
                root = join(join(e, b), f);
            }
        } else if (r[0] == 3) {
            int p = r[1], t = root;
            while (1) {
                push_down(t);
                int before = total_[L[t]];
                if (p <= before) {
                    t = L[t];
                } else if (p > before + len_[t]) {
                    p -= before + len_[t];
                    t = R[t];
                } else {
                    int k = p - before - 1;
                    answers[count++] = start_[t] + (turned_[t] ? len_[t] - 1 - k : k);
                    break;
                }
            }
        } else {
            int* found = (int*)bsearch(&r[1], asked, u, sizeof(int), by_value);
            int v = node[found - asked], path[400], d = 0;
            path[d++] = v;
            while (path[d - 1] != root) {
                path[d] = P[path[d - 1]];
                d++;
            }
            for (int j = d - 1; j >= 0; j--) push_down(path[j]);
            int place = total_[L[v]] + 1;
            for (int j = 0; j + 1 < d; j++) {
                int up = path[j + 1];
                if (R[up] == path[j]) place += total_[L[up]] + len_[up];
            }
            answers[count++] = place;
        }
    }
    free(asked);
    free(node);
    return count;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* o = (int*)calloc(4 * (size_t)q, sizeof(int));
    int* answers = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) {
        scanf("%d %d", &o[4 * i], &o[4 * i + 1]);
        if (o[4 * i] <= 2) scanf("%d", &o[4 * i + 2]);
        if (o[4 * i] == 2) scanf("%d", &o[4 * i + 3]);
    }
    int count = chain_answers(n, q, o, answers);
    for (int i = 0; i < count; i++) printf("%d\n", answers[i]);
    free(o);
    free(answers);
    return 0;
}

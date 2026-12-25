#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int kids[70002][26], nx[140010][26], link_[140010], len_[140010], depth_[140010], jump_[140010];
static int weight_[140010], tin_[140010], free_[140010], at_[140010], order_[140010], fen_[140010], total = 1;

static int extend(int last, int c) {
    int p = last, cur = -1, q;
    if (nx[p][c]) {
        q = nx[p][c];
        if (len_[q] == len_[p] + 1) return q;
    } else {
        cur = total++;
        len_[cur] = len_[last] + 1;
        link_[cur] = 0;
        while (p >= 0 && !nx[p][c]) { nx[p][c] = cur; p = link_[p]; }
        if (p < 0) return cur;
        q = nx[p][c];
        if (len_[q] == len_[p] + 1) { link_[cur] = q; return cur; }
    }
    int clone = total++;
    memcpy(nx[clone], nx[q], sizeof(nx[q]));
    link_[clone] = link_[q];
    len_[clone] = len_[p] + 1;
    while (p >= 0 && nx[p][c] == q) { nx[p][c] = clone; p = link_[p]; }
    link_[q] = clone;
    if (cur < 0) return clone;
    link_[cur] = clone;
    return cur;
}

static int shared(int a, int b) {
    if (depth_[a] < depth_[b]) { int s = a; a = b; b = s; }
    while (depth_[a] > depth_[b]) a = depth_[jump_[a]] >= depth_[b] ? jump_[a] : link_[a];
    while (a != b) {
        if (jump_[a] != jump_[b]) { a = jump_[a]; b = jump_[b]; }
        else { a = link_[a]; b = link_[b]; }
    }
    return len_[a];
}

static void change(int i, int d) {
    for (; i <= total; i += i & -i) fen_[i] += d;
}

static int upto(int i) {
    int s = 0;
    for (; i > 0; i -= i & -i) s += fen_[i];
    return s;
}

/* position of the k-th marked place */
static int kth(int k) {
    int pos = 0;
    for (int step = 1 << 18; step; step >>= 1)
        if (pos + step <= total && fen_[pos + step] < k) { pos += step; k -= fen_[pos]; }
    return pos + 1;
}
/* writes the number of different phrases after each key into out */
void count_phrases(const char* keys, long long* out) {
    static int stack[70002], typed[70002], state[70002], bfs[70002], bucket[70002], added[70002], live;
    static long long before[70002];
    int n = strlen(keys), nodes = 1, top = 0;
    for (int i = 0; i < n; i++) {
        if (keys[i] == '<') {
            if (top > 0) top--;
            typed[i] = -1;
            continue;
        }
        int c = keys[i] - 'a', u = stack[top];
        if (!kids[u][c]) kids[u][c] = nodes++;
        stack[++top] = kids[u][c];
        typed[i] = kids[u][c];
    }
    link_[0] = -1;
    int tail = 1;
    for (int head = 0; head < tail; head++) {
        int v = bfs[head];
        for (int c = 0; c < 26; c++)
            if (kids[v][c]) {
                state[kids[v][c]] = extend(state[v], c);
                bfs[tail++] = kids[v][c];
            }
    }
    for (int v = 0; v < total; v++) bucket[len_[v]]++;
    for (int i = 1; i <= n; i++) bucket[i] += bucket[i - 1];
    for (int v = 0; v < total; v++) order_[--bucket[len_[v]]] = v;
    for (int i = 1; i < total; i++) {
        int v = order_[i], p = link_[v], j = jump_[p];
        depth_[v] = depth_[p] + 1;
        jump_[v] = depth_[p] - depth_[j] == depth_[j] - depth_[jump_[j]] ? jump_[j] : p;
    }
    for (int v = 0; v < total; v++) weight_[v] = 1;
    for (int i = total - 1; i > 0; i--) weight_[link_[order_[i]]] += weight_[order_[i]];
    free_[0] = 1;
    for (int i = 1; i < total; i++) {
        int v = order_[i], p = link_[v];
        tin_[v] = free_[p];
        free_[p] += weight_[v];
        free_[v] = tin_[v] + 1;
        at_[tin_[v]] = v;
    }
    long long count = 0;
    int now = 0;
    for (int i = 0; i < n; i++) {
        if (typed[i] < 0) {
            if (now > 0) {
                now--;
                change(added[now], -1);
                live--;
                count = before[now];
            }
        } else {
            int x = state[typed[i]], t = tin_[x], best = 0;
            int smaller = upto(t - 1);
            if (smaller > 0) best = shared(at_[kth(smaller)], x);
            if (smaller < live) {
                int other = shared(x, at_[kth(smaller + 1)]);
                if (other > best) best = other;
            }
            added[now] = t;
            before[now++] = count;
            count += len_[x] - best;
            change(t, 1);
            live++;
        }
        out[i] = count;
    }
}

int main(void) {
    static char keys[70005];
    static long long out[70005];
    if (scanf("%70000s", keys) != 1) return 0;
    count_phrases(keys, out);
    for (int i = 0; keys[i]; i++) printf("%lld\n", out[i]);
    return 0;
}

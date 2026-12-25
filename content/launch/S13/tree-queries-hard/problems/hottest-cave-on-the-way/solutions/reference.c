#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOST 75005
#define NEVER 1000000000
static int under[MOST], heavy[MOST], top[MOST], depth[MOST];  // of a cave: the caves below it with itself, the next cave of its chain, the head of its chain, its depth in the chain
static int first[MOST], length[MOST];  // of a head: its tree has the nodes first + 1, first + 2, ...; the caves of its chain
static int winner[2 * MOST], turns[2 * MOST];  // of a tree node: the hottest cave, and the minute at which something below can turn
static long long start[MOST], speed[MOST];  // the heat of a cave at minute t is start + speed * t
static long long now;

long long heat(int x) {
    return start[x] + speed[x] * now;
}

/* The match at node i between the winners of its two halves. */
void play(int o, int i) {
    int j = o + 2 * i, x = winner[j], y = winner[j + 1];
    long long lead = heat(x) - heat(y);
    if (lead < 0 || (lead == 0 && speed[y] > speed[x])) {
        x = winner[j + 1];
        y = winner[j];
        lead = -lead;
    }
    long long soon = turns[j] < turns[j + 1] ? turns[j] : turns[j + 1];
    if (speed[y] > speed[x]) {
        long long turn = now + lead / (speed[y] - speed[x]) + 1;  // the first minute at which y is hotter
        if (turn < soon) soon = turn;
    }
    winner[o + i] = x;
    turns[o + i] = (int)soon;
}

void repair(int o, int i) {
    if (turns[o + i] > now) return;
    repair(o, 2 * i);
    repair(o, 2 * i + 1);
    play(o, i);
}

/* The largest of best and the heat at the depths i..j of the chain of h. */
long long hottest(int h, int i, int j, long long best) {
    int o = first[h];
    for (i += length[h], j += length[h] + 1; i < j; i >>= 1, j >>= 1) {
        if (i & 1) {
            repair(o, i);
            if (heat(winner[o + i]) > best) best = heat(winner[o + i]);
            i++;
        }
        if (j & 1) {
            j--;
            repair(o, j);
            if (heat(winner[o + j]) > best) best = heat(winner[o + j]);
        }
    }
    return best;
}

// p[i] is the cave from which cave i was dug. ops[i] is {1, v, r} or {2, u, v}, at minute i + 1.
// Writes the answers in order and returns how many there are.
int hottest_on_route(int n, const int* p, int q, int (*ops)[3], long long* answers) {
    for (int v = n; v >= 1; v--) {
        under[v]++;
        if (v > 1) under[p[v]] += under[v];
    }
    for (int v = 2; v <= n; v++) {
        if (heavy[p[v]] == 0 || under[v] > under[heavy[p[v]]]) heavy[p[v]] = v;
    }
    for (int i = 0; i < 2 * MOST; i++) turns[i] = NEVER;
    int o = 0, count = 0;
    for (int h = 1; h <= n; h++) {
        if (top[h] != 0) continue;
        int s = 0;
        for (int v = h; v != 0; v = heavy[v]) {
            top[v] = h;
            depth[v] = s++;
        }
        for (int v = h; v != 0; v = heavy[v]) winner[o + s + depth[v]] = v;
        for (int i = s - 1; i > 0; i--) winner[o + i] = winner[o + 2 * i];
        first[h] = o;
        length[h] = s;
        o += 2 * s;
    }
    for (int t = 0; t < q; t++) {
        now = t + 1;
        int u = ops[t][1], v = ops[t][2];
        if (ops[t][0] == 1) {
            start[u] += (speed[u] - v) * now;
            speed[u] = v;
            int h = top[u];
            for (int i = (length[h] + depth[u]) >> 1; i > 0; i >>= 1) play(first[h], i);
        } else {
            long long best = -4000000000000000000LL;  // colder than any cave
            while (top[u] != top[v]) {
                if (top[u] < top[v]) {
                    int other = u;
                    u = v;
                    v = other;
                }
                best = hottest(top[u], 0, depth[u], best);
                u = p[top[u]];
            }
            int i = depth[u] < depth[v] ? depth[u] : depth[v];
            answers[count++] = hottest(top[u], i, depth[u] + depth[v] - i, best);
        }
    }
    return count;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* p = (int*)calloc(n + 1, sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &p[i]);
    int (*ops)[3] = calloc(q, sizeof(*ops));
    for (int i = 0; i < q; i++) scanf("%d %d %d", &ops[i][0], &ops[i][1], &ops[i][2]);
    long long* answers = (long long*)calloc(q, sizeof(long long));
    int count = hottest_on_route(n, p, q, ops, answers);
    for (int i = 0; i < count; i++) printf("%lld\n", answers[i]);
    return 0;
}

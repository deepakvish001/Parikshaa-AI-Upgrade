#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* One treap for everybody, keyed by person * 10^10 + time. Node 0 is "no node". */
#define NODES 50005
typedef struct {
    long long key[NODES];
    int value[NODES], left[NODES], right[NODES];
    unsigned priority[NODES], seed;
    int root, used;
} Plan;

Plan* plan_new(void) {
    Plan* p = (Plan*)calloc(1, sizeof(Plan));
    p->seed = 2463534242u;
    return p;
}

static long long make_key(int person, int time) {
    return person * 10000000000LL + time;
}

/* a gets the keys below k, b the rest */
static void split(Plan* p, int t, long long k, int* a, int* b) {
    if (!t) {
        *a = *b = 0;
    } else if (p->key[t] < k) {
        *a = t;
        split(p, p->right[t], k, &p->right[t], b);
    } else {
        *b = t;
        split(p, p->left[t], k, a, &p->left[t]);
    }
}

static int merge(Plan* p, int a, int b) {
    if (!a || !b) return a ? a : b;
    if (p->priority[a] > p->priority[b]) {
        p->right[a] = merge(p, p->right[a], b);
        return a;
    }
    p->left[b] = merge(p, a, p->left[b]);
    return b;
}

static int look(Plan* p, long long k) {
    int t = p->root;
    while (t && p->key[t] != k) t = p->key[t] < k ? p->right[t] : p->left[t];
    return t;
}

int schedule(Plan* p, int person, int time, int status) {
    long long k = make_key(person, time);
    int t = look(p, k);
    if (t) {
        p->value[t] = status;
        return 1;
    }
    t = ++p->used;
    p->seed ^= p->seed << 13;
    p->seed ^= p->seed >> 17;
    p->seed ^= p->seed << 5;
    p->key[t] = k;
    p->value[t] = status;
    p->priority[t] = p->seed;
    int a, b;
    split(p, p->root, k, &a, &b);
    p->root = merge(p, merge(p, a, t), b);
    return 0;
}

int cancel(Plan* p, int person, int time) {
    long long k = make_key(person, time);
    if (!look(p, k)) return 0;
    int a, b, mid, c;
    split(p, p->root, k, &a, &b);
    split(p, b, k + 1, &mid, &c);
    p->root = merge(p, a, c);
    return 1;
}

int status_at(Plan* p, int person, int time) {
    long long k = make_key(person, time), low = make_key(person, 0);
    int t = p->root, best = 0;
    while (t) {
        if (p->key[t] <= k) {
            best = t;
            t = p->right[t];
        } else {
            t = p->left[t];
        }
    }
    return best && p->key[best] >= low ? p->value[best] : 0;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    Plan* plan = plan_new();
    while (q--) {
        char op;
        int person, time, status;
        if (scanf(" %c %d %d", &op, &person, &time) != 3) break;
        if (op == 'C') printf("%d\n", cancel(plan, person, time));
        else if (op == 'Q') printf("%d\n", status_at(plan, person, time));
        else if (scanf("%d", &status) == 1) printf("%d\n", schedule(plan, person, time, status));
    }
    return 0;
}

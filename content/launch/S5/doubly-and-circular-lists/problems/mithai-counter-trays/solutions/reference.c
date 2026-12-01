#include <stdio.h>
#include <string.h>

/* Two doubly linked lists in one array pool, most recently used first.
   Class 1 (regular): sentinels 0 (head) and 1 (tail). Class 2 (festival): sentinels 2 and 3.
   Every tray is one node; where_[key] is its node (or -1 when it is not on the counter). */
#define MAXQ 40010
#define MAXKEY 100000
static int tkey[MAXQ], tval[MAXQ], tcls[MAXQ], prv[MAXQ], nxt[MAXQ];
static int where_[MAXKEY + 1];
static int used = 4, sz = 0, cap = 0;

static int head_of(int cls) { return cls == 1 ? 0 : 2; }
static int tail_of(int cls) { return cls == 1 ? 1 : 3; }

static void unlink_node(int node) {
    nxt[prv[node]] = nxt[node];
    prv[nxt[node]] = prv[node];
}

static void add_front(int node, int cls) {
    int head = head_of(cls), first = nxt[head];
    prv[node] = head;
    nxt[node] = first;
    prv[first] = node;
    nxt[head] = node;
    tcls[node] = cls;
}

int get_tray(int key) {
    int node = where_[key];
    if (node == -1) return -1;
    /* A hit is a use: move the tray to the front of its own class list. */
    unlink_node(node);
    add_front(node, tcls[node]);
    return tval[node];
}

void put_tray(int key, int value, int cls) {
    int node = where_[key];
    if (node != -1) {
        unlink_node(node);
        tval[node] = value;
        add_front(node, cls);
        return;
    }
    if (sz == cap) {
        /* Evict the least recently used tray of class 1; only if there is none, of class 2. */
        int victim_cls = nxt[head_of(1)] != tail_of(1) ? 1 : 2;
        int victim = prv[tail_of(victim_cls)];
        unlink_node(victim);
        where_[tkey[victim]] = -1;
        sz--;
    }
    node = used++;
    tkey[node] = key;
    tval[node] = value;
    add_front(node, cls);
    where_[key] = node;
    sz++;
}

int main(void) {
    int q;
    if (scanf("%d %d", &cap, &q) != 2) return 0;
    memset(where_, -1, sizeof(where_));
    nxt[0] = 1; prv[1] = 0; prv[0] = -1; nxt[1] = -1;
    nxt[2] = 3; prv[3] = 2; prv[2] = -1; nxt[3] = -1;
    char op[8];
    for (int i = 0; i < q; i++) {
        scanf("%7s", op);
        if (strcmp(op, "get") == 0) {
            int key;
            scanf("%d", &key);
            printf("%d\n", get_tray(key));
        } else {
            int key, value, cls;
            scanf("%d %d %d", &key, &value, &cls);
            put_tray(key, value, cls);
        }
    }
    return 0;
}

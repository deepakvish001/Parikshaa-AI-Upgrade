#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define SLOTS (1 << 18)
#define LIMIT 100005
typedef struct {
    long long key;
    int alive, stamp, born;
    long long priority;
} Token;
typedef struct {
    long long key;
    int head;
} Owner;
typedef struct {
    long long priority, id;
    int stamp;
} Entry;

static Token tokens[SLOTS];
static Owner owners[SLOTS];
static long long nodeId[LIMIT];
static int nodeBorn[LIMIT], nodeNext[LIMIT], nodes;
static Entry heap[LIMIT];
static int size;

static int slot_of(long long key) {
    return (int)(((unsigned long long)key * 11400714819323198485ULL) >> 46);
}

static Token* token_at(long long key) {
    int at = slot_of(key);
    while (tokens[at].key && tokens[at].key != key) at = (at + 1) & (SLOTS - 1);
    return &tokens[at];
}

static Owner* owner_at(long long key) {
    int at = slot_of(key);
    while (owners[at].key && owners[at].key != key) at = (at + 1) & (SLOTS - 1);
    return &owners[at];
}

static int before(Entry a, Entry b) {
    return a.priority > b.priority || (a.priority == b.priority && a.stamp < b.stamp);
}

static void push(Entry e) {
    int i = size++;
    while (i > 0 && before(e, heap[(i - 1) / 2])) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i] = e;
}

static Entry pop(void) {
    Entry top = heap[0], last = heap[--size];
    int i = 0;
    while (2 * i + 1 < size) {
        int c = 2 * i + 1;
        if (c + 1 < size && before(heap[c + 1], heap[c])) c++;
        if (!before(heap[c], last)) break;
        heap[i] = heap[c];
        i = c;
    }
    heap[i] = last;
    return top;
}

void desk_run(const char* kind, long long a, long long b, long long c, int stamp) {
    if (kind[0] == 'A') {
        Token* t = token_at(a);
        if (t->key && t->alive) {
            puts("DUPLICATE");
            return;
        }
        t->key = a;
        t->alive = 1;
        t->stamp = t->born = stamp;
        t->priority = c;
        Owner* o = owner_at(b);
        if (!o->key) {
            o->key = b;
            o->head = 0;
        }
        nodes++;
        nodeId[nodes] = a;
        nodeBorn[nodes] = stamp;
        nodeNext[nodes] = o->head;
        o->head = nodes;
        push((Entry){c, a, stamp});
        puts("OK");
    } else if (kind[0] == 'C') {
        Token* t = token_at(a);
        if (t->key && t->alive) {
            t->alive = 0;
            puts("OK");
        } else {
            puts("MISSING");
        }
    } else if (kind[0] == 'B') {
        Token* t = token_at(a);
        if (!t->key || !t->alive) {
            puts("MISSING");
            return;
        }
        t->priority += b;
        t->stamp = stamp;
        push((Entry){t->priority, a, stamp});
        printf("%lld\n", t->priority);
    } else if (kind[0] == 'S') {
        while (size) {
            Entry e = pop();
            Token* t = token_at(e.id);
            if (t->alive && t->stamp == e.stamp) {
                t->alive = 0;
                printf("%lld\n", e.id);
                return;
            }
        }
        puts("EMPTY");
    } else {
        Owner* o = owner_at(a);
        int removed = 0;
        if (o->key) {
            for (int n = o->head; n; n = nodeNext[n]) {
                Token* t = token_at(nodeId[n]);
                if (t->alive && t->born == nodeBorn[n]) {
                    t->alive = 0;
                    removed++;
                }
            }
            o->head = 0;
        }
        printf("%d\n", removed);
    }
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int i = 1; i <= q; i++) {
        char kind[10];
        long long a = 0, b = 0, c = 0;
        scanf("%9s", kind);
        if (kind[0] == 'A') scanf("%lld %lld %lld", &a, &b, &c);
        else if (kind[0] == 'B') scanf("%lld %lld", &a, &b);
        else if (kind[0] != 'S') scanf("%lld", &a);
        desk_run(kind, a, b, c, i);
    }
    return 0;
}

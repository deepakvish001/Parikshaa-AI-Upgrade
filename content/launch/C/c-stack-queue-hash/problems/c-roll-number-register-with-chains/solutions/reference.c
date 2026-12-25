#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int roll;
    int room;
    struct Node *next;
} Node;

typedef struct {
    Node **bucket;
    int m;
    int size;
} Register;

static int alive = 0;

Node *node_new(int roll, int room) {
    Node *n = malloc(sizeof *n);
    if (!n) exit(1);
    n->roll = roll;
    n->room = room;
    n->next = NULL;
    alive++;
    return n;
}

void node_free(Node *n) {
    alive--;
    free(n);
}

int reg_hash(int roll, int m) {
    int h = roll % m;
    return h < 0 ? h + m : h;
}

void reg_init(Register *r, int m) {
    r->bucket = calloc((size_t)m, sizeof *r->bucket);
    if (!r->bucket) exit(1);
    r->m = m;
    r->size = 0;
}

static Node **find_link(const Register *r, int roll) {
    Node **link = &r->bucket[reg_hash(roll, r->m)];
    while (*link && (*link)->roll != roll) link = &(*link)->next;
    return link;
}

int reg_put(Register *r, int roll, int room) {
    Node *found = *find_link(r, roll);
    if (found) {
        found->room = room;
        return 0;
    }
    int h = reg_hash(roll, r->m);
    Node *n = node_new(roll, room);
    n->next = r->bucket[h];
    r->bucket[h] = n;
    r->size++;
    return 1;
}

int reg_get(const Register *r, int roll, int *room) {
    Node *found = *find_link(r, roll);
    if (!found) return 0;
    *room = found->room;
    return 1;
}

int reg_remove(Register *r, int roll) {
    Node **link = find_link(r, roll);
    Node *gone = *link;
    if (!gone) return 0;
    *link = gone->next;
    node_free(gone);
    r->size--;
    return 1;
}

void reg_free(Register *r) {
    for (int i = 0; i < r->m; i++) {
        while (r->bucket[i]) {
            Node *gone = r->bucket[i];
            r->bucket[i] = gone->next;
            node_free(gone);
        }
    }
    free(r->bucket);
    r->bucket = NULL;
}

int main(void) {
    Register reg = {NULL, 0, 0};
    int m, q;
    if (scanf("%d %d", &m, &q) != 2) return 0;
    reg_init(&reg, m);
    while (q--) {
        int op, roll, room = 0;
        if (scanf("%d %d", &op, &roll) != 2) return 0;
        if (op == 1) {
            if (scanf("%d", &room) != 1) return 0;
            puts(reg_put(&reg, roll, room) ? "new" : "moved");
        } else if (op == 2) {
            if (reg_get(&reg, roll, &room)) printf("%d\n", room);
            else puts("absent");
        } else if (op == 3) {
            puts(reg_remove(&reg, roll) ? "removed" : "absent");
        } else {
            int h = reg_hash(roll, m), len = 0, first[5];
            Node *n = reg.bucket && h >= 0 && h < m ? reg.bucket[h] : NULL;
            for (; n && len < 5000; n = n->next, len++)
                if (len < 5) first[len] = n->roll;
            printf("%d %d", h, len);
            for (int i = 0; i < len && i < 5; i++) printf(" %d", first[i]);
            printf("\n");
        }
    }
    int size = reg.size;
    reg_free(&reg);
    printf("%d %d\n", size, alive);
    return 0;
}

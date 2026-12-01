#include <stdio.h>
#include <stdlib.h>

/* The pool: node i has value val[i] and next nxt[i]; node 0 is null. */
static int val[100001], nxt[100001];
static int used;

/* Add a node with value v at the end of the list. *head and *tail are changed in place. */
void push_back(int *head, int *tail, int v) {
    int node = ++used;
    val[node] = v;
    nxt[node] = 0; /* the new node is the last one: its next is null */
    if (*head == 0) *head = node;
    else nxt[*tail] = node;
    *tail = node; /* the tail always moves to the new node */
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        used = 0;
        int head = 0, tail = 0;
        for (int i = 0; i < n; i++) {
            int v;
            scanf("%d", &v);
            push_back(&head, &tail, v);
        }
        int length = 0;
        for (int cur = head; cur != 0; cur = nxt[cur]) length++;
        printf("%d\n", length);
        for (int cur = head; cur != 0; cur = nxt[cur]) printf(nxt[cur] != 0 ? "%d " : "%d\n", val[cur]);
    }
    return 0;
}

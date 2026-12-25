#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct Node {
    int v;
    struct Node* next;
} Node;

/* Relink the nodes so that v never goes down. Return the new first node. */
Node* sort_readings(Node* head) {
    Node* odd = head;
    Node* even_chain = NULL;
    while (odd != NULL && odd->next != NULL) {
        Node* even = odd->next;
        odd->next = even->next;
        even->next = even_chain;
        even_chain = even;
        odd = odd->next;
    }
    Node* a = head;
    Node* b = even_chain;
    Node dummy = {0, NULL};
    Node* tail = &dummy;
    while (a != NULL && b != NULL) {
        if (a->v <= b->v) {
            tail->next = a;
            a = a->next;
        } else {
            tail->next = b;
            b = b->next;
        }
        tail = tail->next;
    }
    tail->next = a != NULL ? a : b;
    return dummy.next;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    Node* nodes = (Node*)malloc(n * sizeof(Node));
    for (int i = 0; i < n; i++) {
        scanf("%d", &nodes[i].v);
        nodes[i].next = i + 1 < n ? &nodes[i + 1] : NULL;
    }
    for (Node* p = sort_readings(&nodes[0]); p != NULL; p = p->next) printf("%d ", p->v);
    printf("\n");
    free(nodes);
    return 0;
}

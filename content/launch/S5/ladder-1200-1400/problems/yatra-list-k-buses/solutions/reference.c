#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int val;
    struct Node* next;
} Node;

/* Fills parts[0..k-1] with the head of each bus (NULL for an empty bus). */
void split_into_buses(Node* head, int k, Node** parts) {
    int n = 0;
    for (Node* p = head; p != NULL; p = p->next) n++;
    int base = n / k, extra = n % k;
    Node* cur = head;
    for (int b = 0; b < k; b++) {
        int size = base + (b < extra ? 1 : 0);
        if (size == 0) {
            parts[b] = NULL;
            continue;
        }
        parts[b] = cur;
        for (int step = 0; step < size - 1; step++) cur = cur->next;
        Node* nxt = cur->next; /* save the rest before cutting */
        cur->next = NULL;
        cur = nxt;
    }
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    Node* pool = malloc(sizeof(Node) * (n > 0 ? n : 1));
    for (int i = 0; i < n; i++) {
        scanf("%d", &pool[i].val);
        pool[i].next = NULL;
        if (i > 0) pool[i - 1].next = &pool[i];
    }
    Node** parts = malloc(sizeof(Node*) * k);
    split_into_buses(n > 0 ? &pool[0] : NULL, k, parts);
    for (int b = 0; b < k; b++) {
        int c = 0;
        for (Node* p = parts[b]; p != NULL; p = p->next) c++;
        printf("%d", c);
        for (Node* p = parts[b]; p != NULL; p = p->next) printf(" %d", p->val);
        printf("\n");
    }
    free(pool);
    free(parts);
    return 0;
}

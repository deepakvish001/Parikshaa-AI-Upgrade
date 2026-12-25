#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct Node {
    int val;
    struct Node* next;
} Node;

/* Unlink every code that appears more than once. Return the new head. */
Node* keep_singles(Node* head) {
    Node dummy;
    dummy.val = 0;
    dummy.next = head;
    Node* prev = &dummy;
    while (prev->next) {
        Node* node = prev->next;
        if (node->next && node->next->val == node->val) {
            int bad = node->val;
            while (node && node->val == bad) node = node->next;
            prev->next = node;
        } else {
            prev = node;
        }
    }
    return dummy.next;
}

static Node pool[100005];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &pool[i].val) != 1) return 0;
        pool[i].next = NULL;
        if (i) pool[i - 1].next = &pool[i];
    }
    Node* node = keep_singles(n ? &pool[0] : NULL);
    if (!node) printf("-");
    for (; node; node = node->next) printf("%d ", node->val);
    printf("\n");
    return 0;
}

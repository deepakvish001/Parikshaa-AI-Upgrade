#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct Node {
    int val;
    struct Node* next;
} Node;

/* head is the card with the most significant digit. Returns the head of number + 1. */
Node* add_one(Node* head) {
    Node* last = NULL;
    for (Node* node = head; node != NULL; node = node->next) {
        if (node->val != 9) last = node;
    }
    if (last == NULL) {
        Node* front = (Node*)malloc(sizeof(Node));
        front->val = 0;
        front->next = head;
        head = front;
        last = front;
    }
    last->val++;
    for (Node* node = last->next; node != NULL; node = node->next) node->val = 0;
    return head;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    Node* nodes = (Node*)calloc(n, sizeof(Node));
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &nodes[i].val) != 1) return 0;
        nodes[i].next = i + 1 < n ? &nodes[i + 1] : NULL;
    }
    for (Node* node = add_one(nodes); node != NULL; node = node->next) printf("%d ", node->val);
    printf("\n");
    return 0;
}

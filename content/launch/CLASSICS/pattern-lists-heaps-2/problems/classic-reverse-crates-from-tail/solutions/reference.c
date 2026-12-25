#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct Node {
    int val;
    struct Node* next;
} Node;

/* Reverse groups of k nodes counted from the tail. Returns the new head. */
Node* reverse_from_tail(Node* head, int k) {
    int n = 0;
    for (Node* node = head; node != NULL; node = node->next) n++;
    Node dummy = {0, head};
    Node* before = &dummy;
    for (int i = 0; i < n % k; i++) before = before->next;
    for (int group = 0; group < n / k; group++) {
        Node* tail = before->next;
        for (int step = 0; step < k - 1; step++) {
            Node* moved = tail->next;
            tail->next = moved->next;
            moved->next = before->next;
            before->next = moved;
        }
        before = tail;
    }
    return dummy.next;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    Node* nodes = (Node*)calloc(n, sizeof(Node));
    for (int i = 0; i < n; i++) {
        if (scanf("%d", &nodes[i].val) != 1) return 0;
        nodes[i].next = i + 1 < n ? &nodes[i + 1] : NULL;
    }
    for (Node* node = reverse_from_tail(nodes, k); node != NULL; node = node->next) printf("%d ", node->val);
    printf("\n");
    return 0;
}

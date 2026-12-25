#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct Node {
    int pin;
    struct Node* next;
} Node;

static Node* join_two(Node* a, Node* b) {
    Node dummy = {0, NULL};
    Node* tail = &dummy;
    while (a && b) {
        if (a->pin <= b->pin) {
            tail->next = a;
            a = a->next;
        } else {
            tail->next = b;
            b = b->next;
        }
        tail = tail->next;
    }
    tail->next = a ? a : b;
    return dummy.next;
}

/* heads[i] is the first node of chain i, or NULL. Returns the first node of the joined chain. */
Node* merge_bags(int k, Node** heads) {
    for (int step = 1; step < k; step *= 2)
        for (int i = 0; i + step < k; i += 2 * step)
            heads[i] = join_two(heads[i], heads[i + step]);
    return heads[0];
}

int main(void) {
    int k;
    if (scanf("%d", &k) != 1) return 0;
    Node** heads = (Node**)calloc(k, sizeof(Node*));
    for (int i = 0; i < k; i++) {
        int c;
        if (scanf("%d", &c) != 1) return 0;
        Node** slot = &heads[i];
        while (c--) {
            Node* node = (Node*)malloc(sizeof(Node));
            scanf("%d", &node->pin);
            node->next = NULL;
            *slot = node;
            slot = &node->next;
        }
    }
    Node* node = merge_bags(k, heads);
    if (!node) printf("EMPTY");
    for (; node; node = node->next) printf("%d ", node->pin);
    printf("\n");
    free(heads);
    return 0;
}

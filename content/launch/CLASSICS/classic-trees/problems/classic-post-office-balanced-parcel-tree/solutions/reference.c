#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Node {
    int val;
    struct Node* next;
};

static void build(int k, int at, struct Node** cur, int* out) {
    if (k == 0) return;
    int lo = k / 2;
    build(lo, at + 1, cur, out);
    out[at] = (*cur)->val;
    *cur = (*cur)->next;
    build(k - 1 - lo, at + 1 + lo, cur, out);
}

/* head is the first node of the sorted list. Write the preorder into out. */
void balanced_preorder(struct Node* head, int* out) {
    int count = 0;
    for (struct Node* p = head; p; p = p->next) count++;
    struct Node* cur = head;
    build(count, 0, &cur, out);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    struct Node* nodes = (struct Node*)calloc(n, sizeof(struct Node));
    for (int i = 0; i < n; i++) {
        scanf("%d", &nodes[i].val);
        nodes[i].next = i + 1 < n ? &nodes[i + 1] : NULL;
    }
    int* out = (int*)calloc(n, sizeof(int));
    balanced_preorder(&nodes[0], out);
    for (int i = 0; i < n; i++) printf("%d ", out[i]);
    printf("\n");
    return 0;
}

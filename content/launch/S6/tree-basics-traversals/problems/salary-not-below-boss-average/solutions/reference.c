#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct TreeNode {
    int val;
    struct TreeNode* left;
    struct TreeNode* right;
} TreeNode;

TreeNode* new_node(int v) {
    TreeNode* node = (TreeNode*)calloc(1, sizeof(TreeNode));
    node->val = v;
    return node;
}

/* a is the level order, -1 for no child */
TreeNode* build(const int* a, int m) {
    TreeNode** q = (TreeNode**)malloc(sizeof(TreeNode*) * m);
    int tail = 0, i = 1;
    TreeNode* root = new_node(a[0]);
    q[tail++] = root;
    for (int h = 0; h < tail; h++) {
        TreeNode* node = q[h];
        if (i < m && a[i] != -1) q[tail++] = node->left = new_node(a[i]);
        i++;
        if (i < m && a[i] != -1) q[tail++] = node->right = new_node(a[i]);
        i++;
    }
    free(q);
    return root;
}
typedef struct {
    TreeNode* node;
    long long total;
    int people;
} Item;

/* Return how many employees earn at least the average salary of the bosses above them. */
int count_fair(TreeNode* root) {
    Item* st = (Item*)malloc(sizeof(Item) * 100005);
    int top = 0, fair = 0;
    st[top++] = (Item){root, 0, 0};
    while (top > 0) {
        Item it = st[--top];
        TreeNode* node = it.node;
        fair += (long long)node->val * it.people >= it.total;
        if (node->right) st[top++] = (Item){node->right, it.total + node->val, it.people + 1};
        if (node->left) st[top++] = (Item){node->left, it.total + node->val, it.people + 1};
    }
    free(st);
    return fair;
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int* a = (int*)malloc(sizeof(int) * m);
    for (int i = 0; i < m; i++) scanf("%d", &a[i]);
    TreeNode* root = build(a, m);
    printf("%d\n", count_fair(root));
    return 0;
}

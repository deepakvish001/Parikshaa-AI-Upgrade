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

/* Return how many people have equal coin totals on their two sides. */
int count_balanced(TreeNode* root) {
    TreeNode** order = (TreeNode**)malloc(sizeof(TreeNode*) * 100005);
    int tail = 0, result = 0;
    order[tail++] = root;
    for (int i = 0; i < tail; i++) {
        if (order[i]->left) order[tail++] = order[i]->left;
        if (order[i]->right) order[tail++] = order[i]->right;
    }
    for (int i = tail - 1; i >= 0; i--) {
        TreeNode* node = order[i];
        int a = node->left ? node->left->val : 0;
        int b = node->right ? node->right->val : 0;
        result += a == b;
        node->val += a + b;
    }
    free(order);
    return result;
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int* a = (int*)malloc(sizeof(int) * m);
    for (int i = 0; i < m; i++) scanf("%d", &a[i]);
    TreeNode* root = build(a, m);
    printf("%d\n", count_balanced(root));
    return 0;
}

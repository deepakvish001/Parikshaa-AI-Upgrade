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
int nodes_in(TreeNode* node) {
    if (!node) return 0;
    return nodes_in(node->left) + nodes_in(node->right) + 1;
}

int twins(TreeNode* a, TreeNode* b) {
    if (!a || !b) return 0;
    return twins(a->left, b->right) + twins(a->right, b->left) + 1;
}

/* Return how many nodes must be added so that the shape is symmetric. */
int joints_to_add(TreeNode* root) {
    return nodes_in(root) - 1 - 2 * twins(root->left, root->right);
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int* a = (int*)malloc(sizeof(int) * m);
    for (int i = 0; i < m; i++) scanf("%d", &a[i]);
    TreeNode* root = build(a, m);
    printf("%d\n", joints_to_add(root));
    return 0;
}

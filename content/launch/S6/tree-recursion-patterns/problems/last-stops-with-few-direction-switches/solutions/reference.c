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
int ride(TreeNode* node, int side, int turns, int k) {
    if (!node) return 0;
    if (!node->left && !node->right) return turns <= k ? 1 : 0;
    return ride(node->left, 1, turns + (side == 2), k) + ride(node->right, 2, turns + (side == 1), k);
}

/* Return the number of leaves whose path from the root changes direction at most k times. */
int easy_last_stops(TreeNode* root, int k) {
    return ride(root, 0, 0, k);
}

int main(void) {
    int m0;
    if (scanf("%d", &m0) != 1) return 0;
    int* a0 = (int*)malloc(sizeof(int) * m0);
    for (int i = 0; i < m0; i++) scanf("%d", &a0[i]);
    TreeNode* root = build(a0, m0);
    int k;
    if (scanf("%d", &k) != 1) return 0;
    printf("%d\n", easy_last_stops(root, k));
    return 0;
}

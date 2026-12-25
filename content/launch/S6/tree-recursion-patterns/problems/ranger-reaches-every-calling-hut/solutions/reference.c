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
int walk(TreeNode* node, int depth, int* trails, int* deepest) {
    if (!node) return 0;
    int a = walk(node->left, depth + 1, trails, deepest);
    int b = walk(node->right, depth + 1, trails, deepest);
    *trails += a + b;
    if (node->val == 1 && depth > *deepest) *deepest = depth;
    return (a || b || node->val == 1) ? 1 : 0;
}

/* Return the fewest trail walks to visit every hut marked 1, starting at the root. */
int shortest_round(TreeNode* root) {
    int trails = 0, deepest = 0;
    walk(root, 0, &trails, &deepest);
    return 2 * trails - deepest;
}

int main(void) {
    int m0;
    if (scanf("%d", &m0) != 1) return 0;
    int* a0 = (int*)malloc(sizeof(int) * m0);
    for (int i = 0; i < m0; i++) scanf("%d", &a0[i]);
    TreeNode* root = build(a0, m0);
    printf("%d\n", shortest_round(root));
    return 0;
}

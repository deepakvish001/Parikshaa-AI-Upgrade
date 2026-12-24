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
void walk(TreeNode* node, int depth, int* low, int* high) {
    if (!node->left && !node->right) {
        if (depth < *low) *low = depth;
        if (depth > *high) *high = depth;
    }
    if (node->left) walk(node->left, depth + 1, low, high);
    if (node->right) walk(node->right, depth + 1, low, high);
}

/* Return the longest family line minus the shortest one. */
int line_gap(TreeNode* root) {
    int low = 1000000000, high = 0;
    walk(root, 1, &low, &high);
    return high - low;
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int* a = (int*)malloc(sizeof(int) * m);
    for (int i = 0; i < m; i++) scanf("%d", &a[i]);
    TreeNode* root = build(a, m);
    printf("%d\n", line_gap(root));
    return 0;
}

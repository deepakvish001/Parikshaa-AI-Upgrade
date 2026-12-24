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

/* Return how many employees have no boss above them who earns more. */
int count_standouts(TreeNode* root) {
    TreeNode** nodes = (TreeNode**)malloc(sizeof(TreeNode*) * 200005);
    int* highs = (int*)malloc(sizeof(int) * 200005);
    int top = 0, total = 0;
    nodes[top] = root;
    highs[top++] = 0;
    while (top > 0) {
        top--;
        TreeNode* node = nodes[top];
        int high = highs[top];
        total += node->val >= high;
        if (node->val > high) high = node->val;
        if (node->right) { nodes[top] = node->right; highs[top++] = high; }
        if (node->left) { nodes[top] = node->left; highs[top++] = high; }
    }
    free(nodes);
    free(highs);
    return total;
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int* a = (int*)malloc(sizeof(int) * m);
    for (int i = 0; i < m; i++) scanf("%d", &a[i]);
    TreeNode* root = build(a, m);
    printf("%d\n", count_standouts(root));
    return 0;
}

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
void sizes(TreeNode* node, int w, int* zero, int* one, int* best) {
    *zero = 0;
    *one = 0;
    if (!node) return;
    int a0, a1, b0, b1;
    sizes(node->left, w, &a0, &a1, best);
    sizes(node->right, w, &b0, &b1, best);
    *one = 1 + a0 + b0;
    if (node->val <= w) {
        *zero = 1 + a0 + b0;
        *one = 1 + (a1 + b0 > a0 + b1 ? a1 + b0 : a0 + b1);
    }
    if (*one > *best) *best = *one;
}

/* Return the largest connected group of nodes with value at most w, when one other node may be repaired. */
int largest_safe_group(TreeNode* root, int w) {
    int zero, one, best = 0;
    sizes(root, w, &zero, &one, &best);
    return best;
}

int main(void) {
    int m0;
    if (scanf("%d", &m0) != 1) return 0;
    int* a0 = (int*)malloc(sizeof(int) * m0);
    for (int i = 0; i < m0; i++) scanf("%d", &a0[i]);
    TreeNode* root = build(a0, m0);
    int w;
    if (scanf("%d", &w) != 1) return 0;
    printf("%d\n", largest_safe_group(root, w));
    return 0;
}

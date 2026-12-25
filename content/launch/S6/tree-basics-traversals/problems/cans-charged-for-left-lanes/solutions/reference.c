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
void walk(TreeNode* node, int lefts, int* total) {
    if (!node->left && !node->right) *total += node->val * lefts;
    if (node->left) walk(node->left, lefts + 1, total);
    if (node->right) walk(node->right, lefts, total);
}

/* Return the total rupees: cans at each lane end times the left lanes on its way. */
int porter_bill(TreeNode* root) {
    int total = 0;
    walk(root, 0, &total);
    return total;
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int* a = (int*)malloc(sizeof(int) * m);
    for (int i = 0; i < m; i++) scanf("%d", &a[i]);
    TreeNode* root = build(a, m);
    printf("%d\n", porter_bill(root));
    return 0;
}

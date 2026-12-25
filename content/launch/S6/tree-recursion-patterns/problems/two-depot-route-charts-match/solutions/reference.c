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
int same(TreeNode* a, TreeNode* b) {
    if (!a || !b) return a == b;
    if (a->val != b->val) return 0;
    return same(a->left, b->left) && same(a->right, b->right);
}

/* Return 1 if the two trees are exact copies, else 0. */
int same_chart(TreeNode* first, TreeNode* second) {
    return same(first, second);
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int* a = (int*)malloc(sizeof(int) * m);
    for (int i = 0; i < m; i++) scanf("%d", &a[i]);
    TreeNode* first = build(a, m);
    int k;
    if (scanf("%d", &k) != 1) return 0;
    int* b = (int*)malloc(sizeof(int) * k);
    for (int i = 0; i < k; i++) scanf("%d", &b[i]);
    TreeNode* second = build(b, k);
    printf("%d\n", same_chart(first, second));
    return 0;
}

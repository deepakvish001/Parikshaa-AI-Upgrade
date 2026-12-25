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
int team(TreeNode* node) {
    if (!node) return 0;
    int a = team(node->left);
    int b = team(node->right);
    int x = node->left ? node->left->val : 0;
    int y = node->right ? node->right->val : 0;
    int p = x + a > x + y + b ? x + a : x + y + b;
    int q = y + b > x + y + a ? y + b : x + y + a;
    return p < q ? p : q;
}

/* Return the earliest minute by which everyone has been briefed, one junior at a time. */
int briefing_time(TreeNode* root) {
    return team(root);
}

int main(void) {
    int m0;
    if (scanf("%d", &m0) != 1) return 0;
    int* a0 = (int*)malloc(sizeof(int) * m0);
    for (int i = 0; i < m0; i++) scanf("%d", &a0[i]);
    TreeNode* root = build(a0, m0);
    printf("%d\n", briefing_time(root));
    return 0;
}

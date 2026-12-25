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
int walk(TreeNode* node, int k, int* total) {
    if (!node) return -1;
    int left = walk(node->left, k, total);
    int right = walk(node->right, k, total);
    int far = (left > right ? left : right) + 1;
    if (far == k) *total += node->val;
    return far;
}

/* Return the passengers at stations whose farthest end below is exactly k stops away. */
int short_total(TreeNode* root, int k) {
    int total = 0;
    walk(root, k, &total);
    return total;
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int* a = (int*)malloc(sizeof(int) * m);
    for (int i = 0; i < m; i++) scanf("%d", &a[i]);
    int k;
    scanf("%d", &k);
    TreeNode* root = build(a, m);
    printf("%d\n", short_total(root, k));
    return 0;
}

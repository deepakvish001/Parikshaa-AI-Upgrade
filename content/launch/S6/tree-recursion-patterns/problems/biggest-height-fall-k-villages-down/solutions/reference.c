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
void walk(TreeNode* node, int k, int* high, int depth, int* best) {
    if (!node) return;
    int top = depth == 0 || node->val > high[depth - 1] ? node->val : high[depth - 1];
    high[depth] = top;
    if (depth >= k && high[depth - k] - node->val > *best) *best = high[depth - k] - node->val;
    walk(node->left, k, high, depth + 1, best);
    walk(node->right, k, high, depth + 1, best);
}

/* Return the largest value(upper) - value(lower) with lower at least k edges below upper, or 0. */
int biggest_fall(TreeNode* root, int k) {
    static int high[20001];
    int best = 0;
    walk(root, k, high, 0, &best);
    return best;
}

int main(void) {
    int m0;
    if (scanf("%d", &m0) != 1) return 0;
    int* a0 = (int*)malloc(sizeof(int) * m0);
    for (int i = 0; i < m0; i++) scanf("%d", &a0[i]);
    TreeNode* root = build(a0, m0);
    int k;
    if (scanf("%d", &k) != 1) return 0;
    printf("%d\n", biggest_fall(root, k));
    return 0;
}

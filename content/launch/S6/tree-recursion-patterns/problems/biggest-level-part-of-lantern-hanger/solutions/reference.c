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
int walk(TreeNode* node, int* size, int* best) {
    if (!node) {
        *size = 0;
        return 0;
    }
    int ls, rs;
    int left = walk(node->left, &ls, best);
    int right = walk(node->right, &rs, best);
    *size = ls + rs + 1;
    if (left < 0 || right < 0 || left - right > 1 || right - left > 1) return -1;
    if (*size > *best) *best = *size;
    return (left > right ? left : right) + 1;
}

/* Return the size of the largest subtree that is height balanced everywhere. */
int largest_level_part(TreeNode* root) {
    int best = 0, size;
    walk(root, &size, &best);
    return best;
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int* a = (int*)malloc(sizeof(int) * m);
    for (int i = 0; i < m; i++) scanf("%d", &a[i]);
    TreeNode* root = build(a, m);
    printf("%d\n", largest_level_part(root));
    return 0;
}

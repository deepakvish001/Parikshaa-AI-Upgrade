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
#define NONE (-1000000000)

void plan(TreeNode* node, int* out) {
    if (!node) {
        out[0] = NONE;
        out[1] = NONE;
        out[2] = 0;
        return;
    }
    int a[3], b[3];
    plan(node->left, a);
    plan(node->right, b);
    int a_off = a[1] > a[2] ? a[1] : a[2];
    int b_off = b[1] > b[2] ? b[1] : b[2];
    out[0] = node->val + a[2] + b[2];
    out[1] = a[0] + b_off > b[0] + a_off ? a[0] + b_off : b[0] + a_off;
    out[2] = a_off + b_off;
}

/* Return the largest total of chosen values when every two chosen nodes are at least 3 edges apart. */
int most_water(TreeNode* root) {
    int top[3];
    plan(root, top);
    int best = top[0] > top[1] ? top[0] : top[1];
    return best > top[2] ? best : top[2];
}

int main(void) {
    int m0;
    if (scanf("%d", &m0) != 1) return 0;
    int* a0 = (int*)malloc(sizeof(int) * m0);
    for (int i = 0; i < m0; i++) scanf("%d", &a0[i]);
    TreeNode* root = build(a0, m0);
    printf("%d\n", most_water(root));
    return 0;
}

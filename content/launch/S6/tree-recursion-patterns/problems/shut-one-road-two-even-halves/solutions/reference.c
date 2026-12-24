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
int add_up(TreeNode* node, int* sums, int* used) {
    if (!node) return 0;
    int s = node->val;
    s += add_up(node->left, sums, used);
    s += add_up(node->right, sums, used);
    sums[(*used)++] = s;
    return s;
}

/* Return the smallest difference between the two sides after removing one edge. */
int smallest_gap(TreeNode* root) {
    static int sums[10005];
    int used = 0;
    int total = add_up(root, sums, &used);
    int best = total;
    for (int i = 0; i + 1 < used; i++) {
        int gap = abs(total - 2 * sums[i]);
        if (gap < best) best = gap;
    }
    return best;
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int* a = (int*)malloc(sizeof(int) * m);
    for (int i = 0; i < m; i++) scanf("%d", &a[i]);
    TreeNode* root = build(a, m);
    printf("%d\n", smallest_gap(root));
    return 0;
}

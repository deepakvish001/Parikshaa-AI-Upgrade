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
void walk(TreeNode* node, int* fall, int* rise, int* best) {
    int down[2] = {0, 0}, up[2] = {0, 0};
    TreeNode* kids[2] = {node->left, node->right};
    for (int side = 0; side < 2; side++) {
        if (!kids[side]) continue;
        int f, r;
        walk(kids[side], &f, &r, best);
        if (kids[side]->val < node->val) down[side] = f;
        else if (kids[side]->val > node->val) up[side] = r;
    }
    if (down[0] + up[1] + 1 > *best) *best = down[0] + up[1] + 1;
    if (down[1] + up[0] + 1 > *best) *best = down[1] + up[0] + 1;
    *fall = (down[0] > down[1] ? down[0] : down[1]) + 1;
    *rise = (up[0] > up[1] ? up[0] : up[1]) + 1;
}

/* Return the number of nodes on the longest path whose values strictly fall from one end to the other. */
int longest_falling_run(TreeNode* root) {
    int best = 0, fall, rise;
    walk(root, &fall, &rise, &best);
    return best;
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int* a = (int*)malloc(sizeof(int) * m);
    for (int i = 0; i < m; i++) scanf("%d", &a[i]);
    TreeNode* root = build(a, m);
    printf("%d\n", longest_falling_run(root));
    return 0;
}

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
void walk(TreeNode* node, int x, int* seen, int* place) {
    if (!node) return;
    seen[0]++;
    if (node->val == x) place[0] = seen[0];
    walk(node->left, x, seen, place);
    seen[1]++;
    if (node->val == x) place[1] = seen[1];
    walk(node->right, x, seen, place);
    seen[2]++;
    if (node->val == x) place[2] = seen[2];
}

/* Return the position of station x in the three lists, counting from 1. Write the values to out and return how many. */
int place_in_rounds(TreeNode* root, int x, int* out) {
    int seen[3] = {0, 0, 0};
    walk(root, x, seen, out);
    return 3;
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int* a = (int*)malloc(sizeof(int) * m);
    for (int i = 0; i < m; i++) scanf("%d", &a[i]);
    int x;
    scanf("%d", &x);
    TreeNode* root = build(a, m);
    int* out = (int*)malloc(sizeof(int) * 400005);
    int len = place_in_rounds(root, x, out);
    for (int i = 0; i < len; i++) printf("%s%d", i ? " " : "", out[i]);
    printf("\n");
    free(out);
    return 0;
}

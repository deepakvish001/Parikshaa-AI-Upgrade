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

/* Return the tags in the order the watchman marks them. Write the values to out and return how many. */
int watch_round(TreeNode* root, int* out) {
    static TreeNode* stack[100005];
    int top = 0, len = 0;
    stack[top++] = root;
    while (top) {
        TreeNode* node = stack[--top];
        out[len++] = node->val;
        TreeNode* first = node->left;
        TreeNode* second = node->right;
        if (first && second && first->val < second->val) {
            first = node->right;
            second = node->left;
        }
        if (first) stack[top++] = first;
        if (second) stack[top++] = second;
    }
    return len;
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int* a = (int*)malloc(sizeof(int) * m);
    for (int i = 0; i < m; i++) scanf("%d", &a[i]);
    TreeNode* root = build(a, m);
    static int out[200005];
    int len = watch_round(root, out);
    for (int i = 0; i < len; i++) printf("%s%d", i ? " " : "", out[i]);
    printf("\n");
    return 0;
}

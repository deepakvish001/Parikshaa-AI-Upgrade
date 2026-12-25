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
/* Return, for every village asked about, the first dead-end village served after it, or -1. Write the values to out and return how many. */
int next_dead_ends(TreeNode* root, const int* queries, int q, int* out) {
    int* after = (int*)malloc(sizeof(int) * 100000);
    int* waiting = (int*)malloc(sizeof(int) * 100005);
    TreeNode** st = (TreeNode**)malloc(sizeof(TreeNode*) * 100005);
    for (int i = 0; i < 100000; i++) after[i] = -1;
    int top = 0, held = 0;
    TreeNode* node = root;
    while (node || top > 0) {
        while (node) {
            st[top++] = node;
            node = node->left;
        }
        node = st[--top];
        if (!node->left && !node->right) {
            for (int i = 0; i < held; i++) after[waiting[i]] = node->val;
            held = 0;
        }
        waiting[held++] = node->val;
        node = node->right;
    }
    for (int i = 0; i < q; i++) out[i] = after[queries[i]];
    free(after);
    free(waiting);
    free(st);
    return q;
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int* a = (int*)malloc(sizeof(int) * m);
    for (int i = 0; i < m; i++) scanf("%d", &a[i]);
    int q;
    scanf("%d", &q);
    int* queries = (int*)malloc(sizeof(int) * q);
    for (int i = 0; i < q; i++) scanf("%d", &queries[i]);
    TreeNode* root = build(a, m);
    int* out = (int*)malloc(sizeof(int) * 400005);
    int len = next_dead_ends(root, queries, q, out);
    for (int i = 0; i < len; i++) printf("%s%d", i ? " " : "", out[i]);
    printf("\n");
    free(out);
    return 0;
}

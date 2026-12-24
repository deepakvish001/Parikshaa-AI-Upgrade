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
#define SLOTS 65536
static long long keys[SLOTS];
static int ids[SLOTS];
static int used = 0, best = 0;

int label(TreeNode* node, int* size) {
    if (!node) {
        *size = 0;
        return 0;
    }
    int sa, sb;
    int a = label(node->left, &sa);
    int b = label(node->right, &sb);
    long long key = (a < b ? a : b) * 100000LL + (a < b ? b : a) + 1;
    *size = sa + sb + 1;
    int at = (int)((unsigned long long)(key * 1000003LL) % SLOTS);
    while (ids[at] && keys[at] != key) at = (at + 1) % SLOTS;
    if (ids[at]) {
        if (*size > best) best = *size;
    } else {
        keys[at] = key;
        ids[at] = ++used;
    }
    return ids[at];
}

/* Return the size of the largest subtree shape (sides may swap) that occurs at two different nodes, or 0. */
int largest_twin_branch(TreeNode* root) {
    int size;
    label(root, &size);
    return best;
}

int main(void) {
    int m0;
    if (scanf("%d", &m0) != 1) return 0;
    int* a0 = (int*)malloc(sizeof(int) * m0);
    for (int i = 0; i < m0; i++) scanf("%d", &a0[i]);
    TreeNode* root = build(a0, m0);
    printf("%d\n", largest_twin_branch(root));
    return 0;
}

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
#define BIG 1000000

int cost(TreeNode* a, TreeNode* b) {
    if (!a || !b) return a == b ? 0 : BIG;
    if (a->val != b->val) return BIG;
    int keep = cost(a->left, b->left) + cost(a->right, b->right);
    int turn = 1 + cost(a->left, b->right) + cost(a->right, b->left);
    int best = keep < turn ? keep : turn;
    return best < BIG ? best : BIG;
}

/* Return the fewest child swaps that turn the first tree into the second, or -1. */
int fewest_swaps(TreeNode* first, TreeNode* second) {
    int answer = cost(first, second);
    return answer >= BIG ? -1 : answer;
}

int main(void) {
    int m0;
    if (scanf("%d", &m0) != 1) return 0;
    int* a0 = (int*)malloc(sizeof(int) * m0);
    for (int i = 0; i < m0; i++) scanf("%d", &a0[i]);
    TreeNode* first = build(a0, m0);
    int m1;
    if (scanf("%d", &m1) != 1) return 0;
    int* a1 = (int*)malloc(sizeof(int) * m1);
    for (int i = 0; i < m1; i++) scanf("%d", &a1[i]);
    TreeNode* second = build(a1, m1);
    printf("%d\n", fewest_swaps(first, second));
    return 0;
}

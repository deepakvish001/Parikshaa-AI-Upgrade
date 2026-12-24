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

#define LIMIT 100001
/* fills up[] with parent numbers (0 for the top) and order[] from the top downwards; returns how many */
int scan(TreeNode* root, int* up, int* order) {
    static TreeNode* q[LIMIT];
    int tail = 0;
    q[tail++] = root;
    up[root->val] = 0;
    for (int h = 0; h < tail; h++) {
        TreeNode* child[2] = {q[h]->left, q[h]->right};
        order[h] = q[h]->val;
        for (int s = 0; s < 2; s++)
            if (child[s]) {
                up[child[s]->val] = q[h]->val;
                q[tail++] = child[s];
            }
    }
    return tail;
}

/* Return the node reached after t steps on the path from a to b (b if the path is shorter). */
int joint_after(TreeNode* root, int a, int b, int t) {
    static int up[LIMIT], order[LIMIT], left[LIMIT], right[LIMIT];
    scan(root, up, order);
    int nl = 0, nr = 0, turn = 0;
    for (int v = a; v != 0; v = up[v]) left[nl++] = v;
    for (int v = b; v != 0; v = up[v]) right[nr++] = v;
    while (nl && nr && left[nl - 1] == right[nr - 1]) {
        turn = left[--nl];
        nr--;
    }
    if (t < nl) return left[t];
    if (t == nl) return turn;
    int past = t - nl - 1;
    if (past >= nr) return b;
    return right[nr - 1 - past];
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int* a = (int*)malloc(sizeof(int) * m);
    for (int i = 0; i < m; i++) scanf("%d", &a[i]);
    TreeNode* root = build(a, m);
    int x, y, t;
    scanf("%d %d %d", &x, &y, &t);
    printf("%d\n", joint_after(root, x, y, t));
    return 0;
}

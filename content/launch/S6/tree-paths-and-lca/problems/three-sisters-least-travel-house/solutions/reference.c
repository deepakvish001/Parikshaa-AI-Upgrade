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

/* Return the node with the smallest sum of distances to a, b and c, and write that sum. */
int best_house(TreeNode* root, int a, int b, int c, int* total_out) {
    static int up[LIMIT], order[LIMIT], depth[LIMIT];
    int n = scan(root, up, order);
    depth[0] = -1;
    for (int i = 0; i < n; i++) depth[order[i]] = depth[up[order[i]]] + 1;
    int best = 0, apart_sum = 0;
    int pairs[3][2] = {{a, b}, {b, c}, {a, c}};
    for (int k = 0; k < 3; k++) {
        int p = pairs[k][0], q = pairs[k][1];
        while (p != q) {
            if (depth[p] >= depth[q]) p = up[p];
            else q = up[q];
        }
        apart_sum += depth[pairs[k][0]] + depth[pairs[k][1]] - 2 * depth[p];
        if (depth[p] > depth[best]) best = p;
    }
    *total_out = apart_sum / 2;
    return best;
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int* a = (int*)malloc(sizeof(int) * m);
    for (int i = 0; i < m; i++) scanf("%d", &a[i]);
    TreeNode* root = build(a, m);
    int x, y, z;
    scanf("%d %d %d", &x, &y, &z);
    int total;
    int house = best_house(root, x, y, z, &total);
    printf("%d %d\n", house, total);
    return 0;
}

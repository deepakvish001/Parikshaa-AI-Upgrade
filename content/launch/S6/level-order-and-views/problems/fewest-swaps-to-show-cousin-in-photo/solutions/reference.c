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

/* Return a list with the fewest child swaps that make x the rightmost of its row. Write the values to out and return how many. */
int min_swaps(TreeNode* root, int x, int* out) {
    static TreeNode* order[100005];
    static int parent[100005], depth[100005], height[100005], lc[100005], rc[100005];
    int tail = 0, target = 0;
    order[tail++] = root;
    parent[0] = -1;
    depth[0] = 0;
    for (int i = 0; i < tail; i++) {
        TreeNode* node = order[i];
        lc[i] = rc[i] = -1;
        if (node->val == x) target = i;
        if (node->left) {
            lc[i] = tail;
            parent[tail] = i;
            depth[tail] = depth[i] + 1;
            order[tail++] = node->left;
        }
        if (node->right) {
            rc[i] = tail;
            parent[tail] = i;
            depth[tail] = depth[i] + 1;
            order[tail++] = node->right;
        }
    }
    for (int i = tail - 1; i >= 0; i--) {
        int l = lc[i] < 0 ? -1 : height[lc[i]];
        int r = rc[i] < 0 ? -1 : height[rc[i]];
        height[i] = 1 + (l > r ? l : r);
    }
    int swaps = 0, below = target;
    for (int u = parent[target]; u >= 0; u = parent[u]) {
        if (below == lc[u]) {
            int tall = rc[u] < 0 ? -1 : height[rc[u]];
            if (tall >= depth[target] - depth[u] - 1) swaps++;
        }
        below = u;
    }
    out[0] = swaps;
    return 1;
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int* a = (int*)malloc(sizeof(int) * m);
    for (int i = 0; i < m; i++) scanf("%d", &a[i]);
    TreeNode* root = build(a, m);
    static int out[200005];
    int x;
    scanf("%d", &x);
    int len = min_swaps(root, x, out);
    for (int i = 0; i < len; i++) printf("%s%d", i ? " " : "", out[i]);
    printf("\n");
    return 0;
}

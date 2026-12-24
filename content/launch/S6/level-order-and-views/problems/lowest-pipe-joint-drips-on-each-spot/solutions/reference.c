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

/* Return the noticed joint of each spot, leftmost spot first. Write the values to out and return how many. */
int drip_map(TreeNode* root, int* out) {
    static TreeNode* q[100005];
    static int col[100005];
    int head = 0, tail = 0, low = 0, high = 0, len = 0, offset = 100005;
    col[0] = 0;
    q[tail++] = root;
    static int depth[100005], best[300015], level[300015];
    depth[0] = 0;
    while (head < tail) {
        TreeNode* node = q[head];
        int x = col[head], d = depth[head++];
        int i = x + offset;
        if (!best[i] || d > level[i] || (d == level[i] && node->val < best[i])) {
            best[i] = node->val;
            level[i] = d;
        }
        if (x < low) low = x;
        if (x > high) high = x;
        if (node->left) {
            col[tail] = x - 1;
            depth[tail] = d + 1;
            q[tail++] = node->left;
        }
        if (node->right) {
            col[tail] = x + 2;
            depth[tail] = d + 1;
            q[tail++] = node->right;
        }
    }
    for (int x = low; x <= high; x++)
        if (best[x + offset]) out[len++] = best[x + offset];
    return len;
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int* a = (int*)malloc(sizeof(int) * m);
    for (int i = 0; i < m; i++) scanf("%d", &a[i]);
    TreeNode* root = build(a, m);
    static int out[200005];
    int len = drip_map(root, out);
    for (int i = 0; i < len; i++) printf("%s%d", i ? " " : "", out[i]);
    printf("\n");
    return 0;
}

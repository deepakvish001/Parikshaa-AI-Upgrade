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

/* Return, for every query (x, k), who holds the tray after k passes inside the row of x. Write the values to out and return how many. */
int tea_holders(TreeNode* root, int q, const int* qx, const int* qk, int* out) {
    static TreeNode* line[100005];
    static int start[100005], size[100005], seat[100005];
    int head = 0, tail = 0;
    line[tail++] = root;
    while (head < tail) {
        int first = head, end = tail;
        while (head < end) {
            TreeNode* node = line[head];
            start[node->val] = first;
            size[node->val] = end - first;
            seat[node->val] = head - first;
            head++;
            if (node->left) line[tail++] = node->left;
            if (node->right) line[tail++] = node->right;
        }
    }
    for (int i = 0; i < q; i++) {
        int x = qx[i];
        out[i] = line[start[x] + (seat[x] + qk[i]) % size[x]]->val;
    }
    return q;
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int* a = (int*)malloc(sizeof(int) * m);
    for (int i = 0; i < m; i++) scanf("%d", &a[i]);
    TreeNode* root = build(a, m);
    static int out[200005];
    int q;
    scanf("%d", &q);
    int* qx = (int*)malloc(sizeof(int) * q);
    int* qk = (int*)malloc(sizeof(int) * q);
    for (int i = 0; i < q; i++) scanf("%d %d", &qx[i], &qk[i]);
    int len = tea_holders(root, q, qx, qk, out);
    for (int i = 0; i < len; i++) printf("%s%d", i ? " " : "", out[i]);
    printf("\n");
    return 0;
}

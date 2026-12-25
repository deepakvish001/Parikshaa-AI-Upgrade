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

/* Return the position of the biggest pile and its mangoes. Write the values to out and return how many. */
int best_pile(TreeNode* root, int* out) {
    static TreeNode* q[100005];
    static int col[100005];
    int head = 0, tail = 0;
    col[0] = 0;
    q[tail++] = root;
    static int piles[200005];
    int offset = 100000, low = 0, high = 0;
    while (head < tail) {
        TreeNode* node = q[head];
        int x = col[head++];
        piles[x + offset] += node->val;
        if (x < low) low = x;
        if (x > high) high = x;
        if (node->left) {
            col[tail] = x - 1;
            q[tail++] = node->left;
        }
        if (node->right) {
            col[tail] = x + 1;
            q[tail++] = node->right;
        }
    }
    int best = 0, total = -1;
    for (int x = low; x <= high; x++) {
        int sum = piles[x + offset];
        if (sum > total || (sum == total && abs(x) < abs(best))) {
            best = x;
            total = sum;
        }
    }
    out[0] = best;
    out[1] = total;
    return 2;
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int* a = (int*)malloc(sizeof(int) * m);
    for (int i = 0; i < m; i++) scanf("%d", &a[i]);
    TreeNode* root = build(a, m);
    static int out[200005];
    int len = best_pile(root, out);
    for (int i = 0; i < len; i++) printf("%s%d", i ? " " : "", out[i]);
    printf("\n");
    return 0;
}

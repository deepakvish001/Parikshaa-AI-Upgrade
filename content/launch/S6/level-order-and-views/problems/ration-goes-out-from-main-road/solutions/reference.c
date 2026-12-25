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

/* Return the houses column by column from the main road outwards, west before east. Write the values to out and return how many. */
int ration_order(TreeNode* root, int* out) {
    static TreeNode* q[100005];
    static int col[100005];
    int head = 0, tail = 0, low = 0, high = 0, len = 0;
    col[0] = 0;
    q[tail++] = root;
    static int first[200015], last[200015], nxt[100005];
    int offset = 100005;
    for (int i = 0; i < 200015; i++) first[i] = -1;
    while (head < tail) {
        TreeNode* node = q[head];
        int x = col[head];
        int i = x + offset;
        nxt[head] = -1;
        if (first[i] < 0) first[i] = head;
        else nxt[last[i]] = head;
        last[i] = head;
        head++;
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
    int far = -low > high ? -low : high;
    for (int d = 0; d <= far; d++)
        for (int side = -1; side <= 1; side += 2) {
            if (d == 0 && side == 1) continue;
            for (int j = first[offset + side * d]; j >= 0; j = nxt[j]) out[len++] = q[j]->val;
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
    int len = ration_order(root, out);
    for (int i = 0; i < len; i++) printf("%s%d", i ? " " : "", out[i]);
    printf("\n");
    return 0;
}

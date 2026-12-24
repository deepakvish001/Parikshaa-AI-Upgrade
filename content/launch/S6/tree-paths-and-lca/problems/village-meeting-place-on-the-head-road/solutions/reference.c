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

/* Return the lowest node above all homes and write the sum of their distances to it. */
int meeting_place(TreeNode* root, const int* homes, int k, int* total_out) {
    static int up[LIMIT], order[LIMIT], have[LIMIT];
    int n = scan(root, up, order);
    for (int i = 0; i < k; i++) have[homes[i]] = 1;
    int meet = 0, total = 0;
    for (int i = n - 1; i >= 0; i--) {
        int v = order[i];
        if (have[v] == k && meet == 0) meet = v;
        if (have[v] < k) total += have[v];
        if (up[v]) have[up[v]] += have[v];
    }
    *total_out = total;
    return meet;
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int* a = (int*)malloc(sizeof(int) * m);
    for (int i = 0; i < m; i++) scanf("%d", &a[i]);
    TreeNode* root = build(a, m);
    int k;
    scanf("%d", &k);
    static int homes[100001];
    for (int i = 0; i < k; i++) scanf("%d", &homes[i]);
    int total;
    int meet = meeting_place(root, homes, k, &total);
    printf("%d %d\n", meet, total);
    return 0;
}

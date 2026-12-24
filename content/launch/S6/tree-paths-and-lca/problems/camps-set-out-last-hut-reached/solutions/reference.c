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

/* the numbers directly joined to every number: at most 3 each */
static int near_of[LIMIT][3], degree[LIMIT];
void links(const int* up, const int* order, int n) {
    for (int i = 1; i < n; i++) {
        int v = order[i], p = up[v];
        near_of[v][degree[v]++] = p;
        near_of[p][degree[p]++] = v;
    }
}

/* Return the node farthest from its nearest camp (smallest number on a tie) and write its time. */
int last_hut(TreeNode* root, const int* camps, int k, int* time_out) {
    static int up[LIMIT], order[LIMIT], minute[LIMIT], reached[LIMIT];
    int n = scan(root, up, order);
    links(up, order, n);
    memset(minute, -1, sizeof minute);
    int tail = 0;
    for (int i = 0; i < k; i++) {
        minute[camps[i]] = 0;
        reached[tail++] = camps[i];
    }
    int best = camps[0];
    for (int h = 0; h < tail; h++) {
        int v = reached[h];
        if (minute[v] > minute[best] || (minute[v] == minute[best] && v < best)) best = v;
        for (int i = 0; i < degree[v]; i++) {
            int w = near_of[v][i];
            if (minute[w] >= 0) continue;
            minute[w] = minute[v] + 1;
            reached[tail++] = w;
        }
    }
    *time_out = minute[best];
    return best;
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int* a = (int*)malloc(sizeof(int) * m);
    for (int i = 0; i < m; i++) scanf("%d", &a[i]);
    TreeNode* root = build(a, m);
    int k;
    scanf("%d", &k);
    static int camps[100001];
    for (int i = 0; i < k; i++) scanf("%d", &camps[i]);
    int minute;
    int hut = last_hut(root, camps, k, &minute);
    printf("%d %d\n", hut, minute);
    return 0;
}

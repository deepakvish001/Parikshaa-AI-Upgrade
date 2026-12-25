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

/* Return the length of the shortest walk from s that visits all wanted nodes and may end anywhere. */
int shortest_ride(TreeNode* root, int s, const int* wanted, int k) {
    static int up[LIMIT], order[LIMIT], back[LIMIT], far[LIMIT], q[LIMIT];
    static char needed[LIMIT];
    int n = scan(root, up, order);
    links(up, order, n);
    memset(far, -1, sizeof far);
    far[s] = 0;
    q[0] = s;
    int tail = 1;
    for (int h = 0; h < tail; h++) {
        int v = q[h];
        for (int i = 0; i < degree[v]; i++) {
            int w = near_of[v][i];
            if (far[w] < 0) {
                far[w] = far[v] + 1;
                back[w] = v;
                q[tail++] = w;
            }
        }
    }
    needed[s] = 1;
    int used = 0, longest = 0;
    for (int i = 0; i < k; i++) {
        if (far[wanted[i]] > longest) longest = far[wanted[i]];
        for (int v = wanted[i]; !needed[v]; v = back[v]) {
            needed[v] = 1;
            used++;
        }
    }
    return 2 * used - longest;
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int* a = (int*)malloc(sizeof(int) * m);
    for (int i = 0; i < m; i++) scanf("%d", &a[i]);
    TreeNode* root = build(a, m);
    int s, k;
    scanf("%d %d", &s, &k);
    static int wanted[100001];
    for (int i = 0; i < k; i++) scanf("%d", &wanted[i]);
    printf("%d\n", shortest_ride(root, s, wanted, k));
    return 0;
}

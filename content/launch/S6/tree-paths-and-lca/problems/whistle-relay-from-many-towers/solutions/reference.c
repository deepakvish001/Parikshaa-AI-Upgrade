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

/* fills far[] with distances from start and returns the last node reached */
int search(int start, int* far) {
    static int q[LIMIT];
    memset(far, -1, sizeof(int) * LIMIT);
    far[start] = 0;
    q[0] = start;
    int tail = 1;
    for (int h = 0; h < tail; h++) {
        int v = q[h];
        for (int i = 0; i < degree[v]; i++) {
            int w = near_of[v][i];
            if (far[w] < 0) {
                far[w] = far[v] + 1;
                q[tail++] = w;
            }
        }
    }
    return q[tail - 1];
}

/* For every start node, write the distance to the node farthest from it into answer. */
void hear_times(TreeNode* root, const int* starts, int q, int* answer) {
    static int up[LIMIT], order[LIMIT], from_first[LIMIT], from_second[LIMIT];
    int n = scan(root, up, order);
    links(up, order, n);
    int first_end = search(order[0], from_first);
    int second_end = search(first_end, from_first);
    search(second_end, from_second);
    for (int i = 0; i < q; i++) {
        int x = from_first[starts[i]], y = from_second[starts[i]];
        answer[i] = x > y ? x : y;
    }
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int* a = (int*)malloc(sizeof(int) * m);
    for (int i = 0; i < m; i++) scanf("%d", &a[i]);
    TreeNode* root = build(a, m);
    int q;
    scanf("%d", &q);
    static int starts[100001], answer[100001];
    for (int i = 0; i < q; i++) scanf("%d", &starts[i]);
    hear_times(root, starts, q, answer);
    for (int i = 0; i < q; i++) printf("%d ", answer[i]);
    printf("\n");
    return 0;
}

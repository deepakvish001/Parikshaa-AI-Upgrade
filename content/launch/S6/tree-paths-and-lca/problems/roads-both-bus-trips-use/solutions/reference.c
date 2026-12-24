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

/* writes the lower end of every road on the way from x to y into out; returns how many */
int road_ends(const int* up, int x, int y, int* out) {
    static int left[LIMIT], right[LIMIT];
    int nl = 0, nr = 0, len = 0;
    for (; x != 0; x = up[x]) left[nl++] = x;
    for (; y != 0; y = up[y]) right[nr++] = y;
    while (nl && nr && left[nl - 1] == right[nr - 1]) {
        nl--;
        nr--;
    }
    for (int i = 0; i < nl; i++) out[len++] = left[i];
    for (int i = 0; i < nr; i++) out[len++] = right[i];
    return len;
}

/* Return the number of edges that lie on both the a-b path and the c-d path. */
int shared_roads(TreeNode* root, int a, int b, int c, int d) {
    static int up[LIMIT], order[LIMIT], first[LIMIT], second[LIMIT];
    static char used[LIMIT];
    scan(root, up, order);
    int nf = road_ends(up, a, b, first);
    int ns = road_ends(up, c, d, second);
    for (int i = 0; i < nf; i++) used[first[i]] = 1;
    int shared = 0;
    for (int i = 0; i < ns; i++) shared += used[second[i]];
    return shared;
}

int main(void) {
    int m;
    if (scanf("%d", &m) != 1) return 0;
    int* a = (int*)malloc(sizeof(int) * m);
    for (int i = 0; i < m; i++) scanf("%d", &a[i]);
    TreeNode* root = build(a, m);
    int p, q, r, s;
    scanf("%d %d %d %d", &p, &q, &r, &s);
    printf("%d\n", shared_roads(root, p, q, r, s));
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

struct TreeNode {
    int val;
    TreeNode* left = nullptr;
    TreeNode* right = nullptr;
    TreeNode(int v) : val(v) {}
};

// a is the level order, -1 for no child
TreeNode* build(const vector<int>& a) {
    TreeNode* root = new TreeNode(a[0]);
    vector<TreeNode*> q = {root};
    size_t i = 1;
    for (size_t h = 0; h < q.size(); h++) {
        TreeNode* node = q[h];
        if (i < a.size() && a[i] != -1) q.push_back(node->left = new TreeNode(a[i]));
        i++;
        if (i < a.size() && a[i] != -1) q.push_back(node->right = new TreeNode(a[i]));
        i++;
    }
    return root;
}
int nodesIn(TreeNode* node) {
    if (!node) return 0;
    int total = nodesIn(node->left) + nodesIn(node->right) + 1;  // viz: count
    return total;
}

int twins(TreeNode* a, TreeNode* b) {
    if (!a || !b) return 0;
    int outer = twins(a->left, b->right);
    int inner = twins(a->right, b->left);
    int both = outer + inner + 1;  // viz: twin
    return both;
}

// Return how many nodes must be added so that the shape is symmetric.
int jointsToAdd(TreeNode* root) {
    return nodesIn(root) - 1 - 2 * twins(root->left, root->right);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    vector<int> a(m);
    for (int& v : a) cin >> v;
    TreeNode* root = build(a);
    cout << jointsToAdd(root) << '\n';
    return 0;
}

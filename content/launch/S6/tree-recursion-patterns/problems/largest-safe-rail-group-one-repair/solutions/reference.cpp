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
pair<int, int> sizes(TreeNode* node, int w, int& best) {
    if (!node) return {0, 0};
    auto [a0, a1] = sizes(node->left, w, best);
    auto [b0, b1] = sizes(node->right, w, best);
    int zero = 0, one = 1 + a0 + b0;
    if (node->val <= w) {
        zero = 1 + a0 + b0;
        one = 1 + max(a1 + b0, a0 + b1);
    }
    best = max(best, one);  // viz: junction
    return {zero, one};
}

// Return the largest connected group of nodes with value at most w, when one other node may be repaired.
int largestSafeGroup(TreeNode* root, int w) {
    int best = 0;
    sizes(root, w, best);
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m0;
    cin >> m0;
    vector<int> a0(m0);
    for (int& v : a0) cin >> v;
    TreeNode* root = build(a0);
    int w;
    cin >> w;
    cout << largestSafeGroup(root, w) << '\n';
    return 0;
}

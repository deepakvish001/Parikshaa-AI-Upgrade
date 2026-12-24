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

// Return how many employees have no boss above them who earns more.
int countStandouts(TreeNode* root) {
    vector<pair<TreeNode*, int>> st = {{root, 0}};
    int total = 0;
    while (!st.empty()) {
        auto [node, high] = st.back();
        st.pop_back();
        total += node->val >= high;  // viz: take
        high = high > node->val ? high : node->val;
        if (node->right) st.push_back({node->right, high});
        if (node->left) st.push_back({node->left, high});
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    vector<int> a(m);
    for (int& v : a) cin >> v;
    TreeNode* root = build(a);
    cout << countStandouts(root) << '\n';
    return 0;
}

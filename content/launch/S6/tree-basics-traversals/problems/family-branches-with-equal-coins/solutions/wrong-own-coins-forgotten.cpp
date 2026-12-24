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

// Return how many people have equal coin totals on their two sides.
int countBalanced(TreeNode* root) {
    vector<TreeNode*> order = {root};
    for (size_t i = 0; i < order.size(); i++) {
        if (order[i]->left) order.push_back(order[i]->left);
        if (order[i]->right) order.push_back(order[i]->right);
    }
    int result = 0;
    for (int i = (int)order.size() - 1; i >= 0; i--) {
        TreeNode* node = order[i];
        int a = node->left ? node->left->val : 0;
        int b = node->right ? node->right->val : 0;
        result += a == b;  // viz: take
        node->val = node->left || node->right ? a + b : node->val;
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    vector<int> a(m);
    for (int& v : a) cin >> v;
    TreeNode* root = build(a);
    cout << countBalanced(root) << '\n';
    return 0;
}

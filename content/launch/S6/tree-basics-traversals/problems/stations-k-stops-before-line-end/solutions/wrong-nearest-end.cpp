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
int walk(TreeNode* node, int k, int& total) {
    if (!node) return -1;
    int left = walk(node->left, k, total);
    int right = walk(node->right, k, total);
    int far = !node->left ? right + 1 : (!node->right ? left + 1 : (left < right ? left : right) + 1);
    total += far == k ? node->val : 0;  // viz: take
    return far;
}

// Return the passengers at stations whose farthest end below is exactly k stops away.
int shortTotal(TreeNode* root, int k) {
    int total = 0;
    walk(root, k, total);
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    vector<int> a(m);
    for (int& v : a) cin >> v;
    int k;
    cin >> k;
    TreeNode* root = build(a);
    cout << shortTotal(root, k) << '\n';
    return 0;
}

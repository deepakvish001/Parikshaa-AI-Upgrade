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

// Return the total buckets of each depth, depth 0 first.
vector<int> depthTotals(TreeNode* root) {
    vector<int> totals;
    queue<TreeNode*> q;
    q.push(root);
    while (!q.empty()) {
        int total = 0;
        for (int left = q.size(); left > 0; left--) {
            TreeNode* node = q.front();
            q.pop();
            total += node->val;  // viz: add
            if (node->left) q.push(node->left);
            if (node->right) q.push(node->right);
        }
        totals.push_back(total);
    }
    return totals;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    vector<int> a(m);
    for (int& v : a) cin >> v;
    TreeNode* root = build(a);
    vector<int> answer = depthTotals(root);
    for (size_t i = 0; i < answer.size(); i++) cout << (i ? " " : "") << answer[i];
    cout << '\n';
    return 0;
}

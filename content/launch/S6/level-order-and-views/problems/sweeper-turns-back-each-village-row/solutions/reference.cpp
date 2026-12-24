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

// Return the corners in sweeping order: row 0, then row 1 right to left, row 2 left to right, and so on.
vector<int> sweepOrder(TreeNode* root) {
    vector<int> order;
    vector<TreeNode*> row = {root};
    bool backwards = false;
    while (!row.empty()) {
        int n = row.size();
        for (int i = 0; i < n; i++) {
            TreeNode* node = backwards ? row[n - 1 - i] : row[i];
            order.push_back(node->val);  // viz: sweep
        }
        vector<TreeNode*> nxt;
        for (TreeNode* node : row) {
            if (node->left) nxt.push_back(node->left);
            if (node->right) nxt.push_back(node->right);
        }
        row = nxt;
        backwards = !backwards;
    }
    return order;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    vector<int> a(m);
    for (int& v : a) cin >> v;
    TreeNode* root = build(a);
    vector<int> answer = sweepOrder(root);
    for (size_t i = 0; i < answer.size(); i++) cout << (i ? " " : "") << answer[i];
    cout << '\n';
    return 0;
}

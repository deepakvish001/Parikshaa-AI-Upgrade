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
long long longest(TreeNode* node, long long& total) {
    if (!node) return 0;
    long long a = longest(node->left, total);
    long long b = longest(node->right, total);
    if (node->left && node->right) total += llabs(a - b);
    long long down = node->val + (a > b ? a : b);  // viz: stop
    return down;
}

// Return the smallest total of minutes to add so that all leaves are reached at the same time.
long long waitingMinutes(TreeNode* root) {
    long long total = 0;
    longest(root, total);
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m0;
    cin >> m0;
    vector<int> a0(m0);
    for (int& v : a0) cin >> v;
    TreeNode* root = build(a0);
    cout << waitingMinutes(root) << '\n';
    return 0;
}

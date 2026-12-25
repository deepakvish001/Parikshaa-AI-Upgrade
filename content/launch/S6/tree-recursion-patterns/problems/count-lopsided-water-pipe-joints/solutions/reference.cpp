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
int reachOf(TreeNode* node, int& bad) {
    if (!node) return 0;
    int left = reachOf(node->left, bad);
    int right = reachOf(node->right, bad);
    if (left - right > 1 || right - left > 1) bad++;
    return (left > right ? left : right) + 1;  // viz: joint
}

// Return the number of joints whose two sides differ in reach by more than 1.
int lopsidedJoints(TreeNode* root) {
    int bad = 0;
    reachOf(root, bad);
    return bad;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    vector<int> a(m);
    for (int& v : a) cin >> v;
    TreeNode* root = build(a);
    cout << lopsidedJoints(root) << '\n';
    return 0;
}

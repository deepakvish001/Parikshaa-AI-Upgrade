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
void walk(TreeNode* node, vector<int>& tips) {
    if (!node) return;
    if (!node->left && !node->right) {
        tips.push_back(node->val);  // viz: take
    }
    walk(node->left, tips);
    walk(node->right, tips);
}

// Return the number of branch tips.
int countTips(TreeNode* root) {
    vector<int> tips;
    walk(root, tips);
    return tips.size();
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    vector<int> a(m);
    for (int& v : a) cin >> v;
    TreeNode* root = build(a);
    cout << countTips(root) << '\n';
    return 0;
}

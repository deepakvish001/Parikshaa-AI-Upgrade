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
int team(TreeNode* node) {
    if (!node) return 0;
    int a = team(node->left);
    int b = team(node->right);
    int x = node->left ? node->left->val : 0;
    int y = node->right ? node->right->val : 0;
    int done = min(max(x + a, x + y + b), max(y + b, x + y + a));  // viz: person
    return done;
}

// Return the earliest minute by which everyone has been briefed, one junior at a time.
int briefingTime(TreeNode* root) {
    return team(root);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m0;
    cin >> m0;
    vector<int> a0(m0);
    for (int& v : a0) cin >> v;
    TreeNode* root = build(a0);
    cout << briefingTime(root) << '\n';
    return 0;
}

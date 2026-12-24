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
void walk(TreeNode* node, int lefts, int& total) {
    if (!node->left && !node->right) {
        total += node->val * lefts;  // viz: take
    }
    if (node->left) walk(node->left, lefts + 1, total);
    if (node->right) walk(node->right, lefts, total);
}

// Return the total rupees: cans at each lane end times the left lanes on its way.
int porterBill(TreeNode* root) {
    int total = 0;
    walk(root, 0, total);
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
    cout << porterBill(root) << '\n';
    return 0;
}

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
const int NONE = -1000000000;

array<int, 3> plan(TreeNode* node) {
    if (!node) return {NONE, NONE, 0};
    array<int, 3> a = plan(node->left), b = plan(node->right);
    int a_off = max(a[1], a[2]);
    int b_off = max(b[1], b[2]);
    int take = node->val + a[2] + b[2];
    int child = max(a[0] + b_off, b[0] + a_off);
    int free_total = a_off + b_off;  // viz: point
    return {take, child, free_total};
}

// Return the largest total of chosen values when every two chosen nodes are at least 3 edges apart.
int mostWater(TreeNode* root) {
    array<int, 3> top = plan(root);
    return max(top[0], max(top[1], top[2]));
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m0;
    cin >> m0;
    vector<int> a0(m0);
    for (int& v : a0) cin >> v;
    TreeNode* root = build(a0);
    cout << mostWater(root) << '\n';
    return 0;
}

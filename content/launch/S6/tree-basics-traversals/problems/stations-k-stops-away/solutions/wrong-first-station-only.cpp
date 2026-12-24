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
void walk(TreeNode* node, int depth, int k, vector<int>& found) {
    if (!node) return;
    if (depth == k) {
        found.push_back(node->val);  // viz: take
    }
    walk(node->left, depth + 1, k, found);
    walk(node->right, depth + 1, k, found);
}

// Return the passengers waiting at the stations exactly k stops from the junction.
int passengersAt(TreeNode* root, int k) {
    vector<int> found;
    walk(root, 0, k, found);
    int total = 0;
    if (!found.empty()) total = found[0];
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
    cout << passengersAt(root, k) << '\n';
    return 0;
}

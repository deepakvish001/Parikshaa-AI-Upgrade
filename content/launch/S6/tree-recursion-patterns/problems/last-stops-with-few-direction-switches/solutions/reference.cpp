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
int ride(TreeNode* node, int side, int turns, int k) {
    if (!node) return 0;
    int found = 0;
    if (!node->left && !node->right) {
        found = turns <= k ? 1 : 0;
    } else {
        found = ride(node->left, 1, turns + (side == 2), k);
        found += ride(node->right, 2, turns + (side == 1), k);
    }
    return found;  // viz: stop
}

// Return the number of leaves whose path from the root changes direction at most k times.
int easyLastStops(TreeNode* root, int k) {
    return ride(root, 0, 0, k);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m0;
    cin >> m0;
    vector<int> a0(m0);
    for (int& v : a0) cin >> v;
    TreeNode* root = build(a0);
    int k;
    cin >> k;
    cout << easyLastStops(root, k) << '\n';
    return 0;
}

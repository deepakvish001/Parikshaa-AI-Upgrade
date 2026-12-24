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
int addUp(TreeNode* node, vector<int>& sums) {
    if (!node) return 0;
    int s = node->val + addUp(node->left, sums) + addUp(node->right, sums);
    sums.push_back(s);  // viz: sum
    return s;
}

// Return the smallest difference between the two sides after removing one edge.
int smallestGap(TreeNode* root) {
    vector<int> sums;
    int total = addUp(root, sums);
    int best = total;
    for (size_t i = 0; i + 1 < sums.size(); i++) best = min(best, abs(total - 2 * sums[i]));
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    vector<int> a(m);
    for (int& v : a) cin >> v;
    TreeNode* root = build(a);
    cout << smallestGap(root) << '\n';
    return 0;
}

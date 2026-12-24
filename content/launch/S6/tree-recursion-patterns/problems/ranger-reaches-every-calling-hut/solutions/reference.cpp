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
int walk(TreeNode* node, int depth, int& trails, int& deepest) {
    if (!node) return 0;
    int a = walk(node->left, depth + 1, trails, deepest);
    int b = walk(node->right, depth + 1, trails, deepest);
    trails += a + b;
    if (node->val == 1 && depth > deepest) deepest = depth;
    int wanted = (a || b || node->val == 1) ? 1 : 0;  // viz: hut
    return wanted;
}

// Return the fewest trail walks to visit every hut marked 1, starting at the root.
int shortestRound(TreeNode* root) {
    int trails = 0, deepest = 0;
    walk(root, 0, trails, deepest);
    return 2 * trails - deepest;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m0;
    cin >> m0;
    vector<int> a0(m0);
    for (int& v : a0) cin >> v;
    TreeNode* root = build(a0);
    cout << shortestRound(root) << '\n';
    return 0;
}

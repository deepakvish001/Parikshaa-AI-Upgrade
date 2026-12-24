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
void walk(TreeNode* node, int depth, int& low, int& high) {
    if (!node->left || !node->right) {
        low = low < depth ? low : depth;
        high = high > depth ? high : depth;  // viz: take
    }
    if (node->left) walk(node->left, depth + 1, low, high);
    if (node->right) walk(node->right, depth + 1, low, high);
}

// Return the longest family line minus the shortest one.
int lineGap(TreeNode* root) {
    int low = 1000000000, high = 0;
    walk(root, 1, low, high);
    return high - low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    vector<int> a(m);
    for (int& v : a) cin >> v;
    TreeNode* root = build(a);
    cout << lineGap(root) << '\n';
    return 0;
}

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
int walk(TreeNode* node, int& found) {
    if (!node) return 0;
    int a = walk(node->left, found);
    int b = walk(node->right, found);
    found += a == 1 || b == 1;  // viz: take
    return (node->left != nullptr) + (node->right != nullptr);
}

// Return how many people have exactly one grandchild.
int oneGrandchild(TreeNode* root) {
    int found = 0;
    walk(root, found);
    return found;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    vector<int> a(m);
    for (int& v : a) cin >> v;
    TreeNode* root = build(a);
    cout << oneGrandchild(root) << '\n';
    return 0;
}

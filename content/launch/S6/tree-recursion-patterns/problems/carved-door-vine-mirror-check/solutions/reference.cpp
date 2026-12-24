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
bool mirrorPair(TreeNode* a, TreeNode* b) {
    if (!a || !b) return a == b;
    int x = a->val, y = b->val;  // viz: pair
    if (x != y) return false;
    return mirrorPair(a->left, b->right) && mirrorPair(a->right, b->left);
}

// Return 1 if the tree is its own mirror image, else 0.
int isMirrorDoor(TreeNode* root) {
    return mirrorPair(root->left, root->right) ? 1 : 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    vector<int> a(m);
    for (int& v : a) cin >> v;
    TreeNode* root = build(a);
    cout << isMirrorDoor(root) << '\n';
    return 0;
}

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
pair<int, int> walk(TreeNode* node, int& best) {
    if (!node) return {0, 0};
    auto [left, leftSize] = walk(node->left, best);
    auto [right, rightSize] = walk(node->right, best);
    int size = leftSize + rightSize + 1;  // viz: part
    if (left < 0 || right < 0 || left - right > 1 || right - left > 1) return {-1, size};
    if (size > best) best = size;
    return {(left > right ? left : right) + 1, size};
}

// Return the size of the largest subtree that is height balanced everywhere.
int largestLevelPart(TreeNode* root) {
    int best = 0;
    walk(root, best);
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
    cout << largestLevelPart(root) << '\n';
    return 0;
}

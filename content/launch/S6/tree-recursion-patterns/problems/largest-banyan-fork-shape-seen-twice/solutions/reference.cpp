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
pair<int, int> label(TreeNode* node, map<pair<int, int>, int>& shapes, int& best) {
    if (!node) return {0, 0};
    auto [a, sa] = label(node->left, shapes, best);
    auto [b, sb] = label(node->right, shapes, best);
    pair<int, int> key = {min(a, b), max(a, b)};
    int size = sa + sb + 1;
    if (shapes.count(key)) {
        if (size > best) best = size;
    } else {
        int next_id = (int)shapes.size() + 1;
        shapes[key] = next_id;
    }
    int mine = shapes[key];  // viz: fork
    return {mine, size};
}

// Return the size of the largest subtree shape (sides may swap) that occurs at two different nodes, or 0.
int largestTwinBranch(TreeNode* root) {
    map<pair<int, int>, int> shapes;
    int best = 0;
    label(root, shapes, best);
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m0;
    cin >> m0;
    vector<int> a0(m0);
    for (int& v : a0) cin >> v;
    TreeNode* root = build(a0);
    cout << largestTwinBranch(root) << '\n';
    return 0;
}

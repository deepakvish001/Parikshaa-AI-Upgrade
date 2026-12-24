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
int grade(TreeNode* node, vector<int>& tally) {
    if (!node) return 0;
    int a = grade(node->left, tally);
    int b = grade(node->right, tally);
    int g = a == b ? a + 1 : (a > b ? a : b);
    tally[g]++;  // viz: grade
    return g;
}

// Return the number of joints whose grade equals the grade of the root.
int mainLineJoints(TreeNode* root) {
    vector<int> tally(16, 0);
    int top = grade(root, tally);
    return tally[top];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m0;
    cin >> m0;
    vector<int> a0(m0);
    for (int& v : a0) cin >> v;
    TreeNode* root = build(a0);
    cout << mainLineJoints(root) << '\n';
    return 0;
}

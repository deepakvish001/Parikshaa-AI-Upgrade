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
int depthOf(TreeNode* node, int& best) {
    if (!node) return 0;
    int left = depthOf(node->left, best);
    int right = depthOf(node->right, best);
    int offer = 2 * (left < right ? left : right);
    best = best > offer ? best : offer;  // viz: pair
    return (left > right ? left : right) + 1;
}

// Return twice the longest run length that both sides of one junction can manage.
int longestEqualRuns(TreeNode* root) {
    int best = 0;
    depthOf(root, best);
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
    cout << longestEqualRuns(root) << '\n';
    return 0;
}

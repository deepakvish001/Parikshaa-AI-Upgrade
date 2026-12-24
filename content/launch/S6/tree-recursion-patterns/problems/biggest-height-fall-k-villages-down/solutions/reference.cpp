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
void walk(TreeNode* node, int k, vector<int>& high, int& best) {
    if (!node) return;
    int top = high.empty() ? node->val : max(high.back(), node->val);
    high.push_back(top);  // viz: down
    int depth = (int)high.size() - 1;
    if (depth >= k) best = max(best, high[depth - k] - node->val);
    walk(node->left, k, high, best);
    walk(node->right, k, high, best);
    high.pop_back();
}

// Return the largest value(upper) - value(lower) with lower at least k edges below upper, or 0.
int biggestFall(TreeNode* root, int k) {
    vector<int> high;
    int best = 0;
    walk(root, k, high, best);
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
    int k;
    cin >> k;
    cout << biggestFall(root, k) << '\n';
    return 0;
}

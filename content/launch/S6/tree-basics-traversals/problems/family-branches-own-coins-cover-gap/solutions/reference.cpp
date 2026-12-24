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
// Return how many people can cover the gap between their two sides with their own coins.
int countCoverable(TreeNode* root) {
    vector<TreeNode*> order = {root};
    for (size_t i = 0; i < order.size(); i++) {
        if (order[i]->left) order.push_back(order[i]->left);
        if (order[i]->right) order.push_back(order[i]->right);
    }
    // total[i] is the coins of the whole branch of order[i]; the children of order[i] sit at next, next + 1
    vector<int> total(order.size());
    int found = 0, next = (int)order.size();
    for (int i = (int)order.size() - 1; i >= 0; i--) {
        TreeNode* node = order[i];
        int b = node->right ? total[--next] : 0;
        int a = node->left ? total[--next] : 0;
        found += abs(a - b) <= node->val;  // viz: take
        total[i] = a + b + node->val;
    }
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
    cout << countCoverable(root) << '\n';
    return 0;
}

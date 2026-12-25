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
// Return how many employees earn at least the average salary of the bosses above them.
int countFair(TreeNode* root) {
    struct Item { TreeNode* node; long long total; int people; };
    vector<Item> st = {{root, 0, 0}};
    int fair = 0;
    while (!st.empty()) {
        Item it = st.back();
        st.pop_back();
        TreeNode* node = it.node;
        fair += node->val >= (it.people ? it.total / it.people : 0);  // viz: take
        if (node->right) st.push_back({node->right, it.total + node->val, it.people + 1});
        if (node->left) st.push_back({node->left, it.total + node->val, it.people + 1});
    }
    return fair;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    vector<int> a(m);
    for (int& v : a) cin >> v;
    TreeNode* root = build(a);
    cout << countFair(root) << '\n';
    return 0;
}

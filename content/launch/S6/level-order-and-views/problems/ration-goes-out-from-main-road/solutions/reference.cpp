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

// Return the houses column by column from the main road outwards, west before east.
vector<int> rationOrder(TreeNode* root) {
    map<pair<int, int>, vector<int>> columns;
    vector<pair<TreeNode*, int>> todo = {{root, 0}};
    for (size_t i = 0; i < todo.size(); i++) {
        auto [node, x] = todo[i];
        columns[{abs(x), x}].push_back(node->val);  // viz: place
        if (node->left) todo.push_back({node->left, x - 1});
        if (node->right) todo.push_back({node->right, x + 1});
    }
    vector<int> order;
    for (auto& [key, houses] : columns) order.insert(order.end(), houses.begin(), houses.end());
    return order;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    vector<int> a(m);
    for (int& v : a) cin >> v;
    TreeNode* root = build(a);
    vector<int> answer = rationOrder(root);
    for (size_t i = 0; i < answer.size(); i++) cout << (i ? " " : "") << answer[i];
    cout << '\n';
    return 0;
}

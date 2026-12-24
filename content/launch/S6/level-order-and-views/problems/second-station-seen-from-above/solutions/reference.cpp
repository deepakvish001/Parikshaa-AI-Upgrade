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

// Return the second station of each position from west to east, or -1 alone.
vector<int> secondStations(TreeNode* root) {
    map<int, int> seen, second;
    vector<pair<TreeNode*, int>> todo = {{root, 0}};
    for (size_t i = 0; i < todo.size(); i++) {
        auto [node, x] = todo[i];
        if (++seen[x] == 2) second[x] = node->val;  // viz: meet
        if (node->left) todo.push_back({node->left, x - 1});
        if (node->right) todo.push_back({node->right, x + 1});
    }
    vector<int> out;
    for (auto& [x, v] : second) out.push_back(v);
    if (out.empty()) out.push_back(-1);
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    vector<int> a(m);
    for (int& v : a) cin >> v;
    TreeNode* root = build(a);
    vector<int> answer = secondStations(root);
    for (size_t i = 0; i < answer.size(); i++) cout << (i ? " " : "") << answer[i];
    cout << '\n';
    return 0;
}

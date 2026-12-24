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

// Return, for every query (x, k), who holds the tray after k passes inside the row of x.
vector<int> teaHolders(TreeNode* root, const vector<pair<int, int>>& queries) {
    vector<vector<int>> rows;
    unordered_map<int, pair<int, int>> place;
    vector<TreeNode*> row = {root};
    while (!row.empty()) {
        vector<int> line;
        vector<TreeNode*> nxt;
        for (TreeNode* node : row) {
            place[node->val] = {(int)rows.size(), (int)line.size()};
            line.push_back(node->val);
            if (node->left) nxt.push_back(node->left);
            if (node->right) nxt.push_back(node->right);
        }
        rows.push_back(line);
        row = nxt;
    }
    vector<int> answers;
    for (auto& [x, k] : queries) {
        auto [r, i] = place[x];
        int j = (i + k) % max((int)rows[r].size() - 1, 1);  // viz: jump
        answers.push_back(rows[r][j]);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    vector<int> a(m);
    for (int& v : a) cin >> v;
    TreeNode* root = build(a);
    int q;
    cin >> q;
    vector<pair<int, int>> queries(q);
    for (auto& [x, k] : queries) cin >> x >> k;
    vector<int> answer = teaHolders(root, queries);
    for (size_t i = 0; i < answer.size(); i++) cout << (i ? " " : "") << answer[i];
    cout << '\n';
    return 0;
}

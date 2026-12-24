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

// Return the number of people who get a gift and the sum of their lucky numbers.
vector<int> endGifts(TreeNode* root) {
    int count_ = 0, total = 0;
    vector<TreeNode*> row = {root};
    while (!row.empty()) {
        count_++;
        total += row[0]->val;  // viz: ends
        if (row[0]->val != row.back()->val) {
            count_++;
            total += row.back()->val;
        }
        vector<TreeNode*> nxt;
        for (TreeNode* node : row) {
            if (node->left) nxt.push_back(node->left);
            if (node->right) nxt.push_back(node->right);
        }
        row = nxt;
    }
    return {count_, total};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    vector<int> a(m);
    for (int& v : a) cin >> v;
    TreeNode* root = build(a);
    vector<int> answer = endGifts(root);
    for (size_t i = 0; i < answer.size(); i++) cout << (i ? " " : "") << answer[i];
    cout << '\n';
    return 0;
}

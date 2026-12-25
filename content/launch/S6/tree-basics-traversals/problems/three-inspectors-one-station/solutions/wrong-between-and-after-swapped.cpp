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
void walk(TreeNode* node, vector<int>& pre, vector<int>& mid, vector<int>& post) {
    if (!node) return;
    pre.push_back(node->val);  // viz: take
    walk(node->left, pre, mid, post);
    mid.push_back(node->val);
    walk(node->right, pre, mid, post);
    post.push_back(node->val);
}

int placeOf(const vector<int>& row, int x) {
    int i = 0;
    while (row[i] != x) i++;
    return i + 1;
}

// Return the position of station x in the three lists, counting from 1.
vector<int> placeInRounds(TreeNode* root, int x) {
    vector<int> pre, mid, post;
    walk(root, pre, mid, post);
    return {placeOf(pre, x), placeOf(post, x), placeOf(mid, x)};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    vector<int> a(m);
    for (int& v : a) cin >> v;
    int x;
    cin >> x;
    TreeNode* root = build(a);
    vector<int> answer = placeInRounds(root, x);
    for (size_t i = 0; i < answer.size(); i++) cout << (i ? " " : "") << answer[i];
    cout << '\n';
    return 0;
}

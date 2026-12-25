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

// Return the largest number of files on the tray and the file put on top when that first happened.
vector<int> trayPeak(TreeNode* root) {
    vector<TreeNode*> tray;
    TreeNode* node = root;
    int best = 0, name = 0;
    while (node || !tray.empty()) {
        while (node) {
            tray.push_back(node);  // viz: put
            if ((int)tray.size() > best) {
                best = tray.size();
                name = tray.front()->val;
            }
            node = node->left;
        }
        node = tray.back()->right;  // viz: sign
        tray.pop_back();
    }
    return {best, name};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    vector<int> a(m);
    for (int& v : a) cin >> v;
    TreeNode* root = build(a);
    vector<int> answer = trayPeak(root);
    for (size_t i = 0; i < answer.size(); i++) cout << (i ? " " : "") << answer[i];
    cout << '\n';
    return 0;
}

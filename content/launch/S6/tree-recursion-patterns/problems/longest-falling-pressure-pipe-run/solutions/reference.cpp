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
pair<int, int> walk(TreeNode* node, int& best) {
    int value = node->val;
    int down[2] = {0, 0}, up[2] = {0, 0};
    TreeNode* kids[2] = {node->left, node->right};
    for (int side = 0; side < 2; side++) {
        if (!kids[side]) continue;
        auto [fall, rise] = walk(kids[side], best);
        if (kids[side]->val < value) down[side] = fall;
        else if (kids[side]->val > value) up[side] = rise;
    }
    int through = (down[0] + up[1] > down[1] + up[0] ? down[0] + up[1] : down[1] + up[0]) + 1;
    best = best > through ? best : through;  // viz: join
    return {(down[0] > down[1] ? down[0] : down[1]) + 1, (up[0] > up[1] ? up[0] : up[1]) + 1};
}

// Return the number of nodes on the longest path whose values strictly fall from one end to the other.
int longestFallingRun(TreeNode* root) {
    int best = 0;
    walk(root, best);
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
    cout << longestFallingRun(root) << '\n';
    return 0;
}

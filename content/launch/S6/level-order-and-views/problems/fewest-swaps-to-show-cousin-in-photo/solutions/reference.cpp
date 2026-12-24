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

// Return a list with the fewest child swaps that make x the rightmost of its row.
vector<int> minSwaps(TreeNode* root, int x) {
    vector<TreeNode*> order = {root};
    unordered_map<TreeNode*, TreeNode*> parent;
    unordered_map<TreeNode*, int> depth, height;
    for (size_t i = 0; i < order.size(); i++) {
        TreeNode* node = order[i];
        for (TreeNode* child : {node->left, node->right})
            if (child) {
                parent[child] = node;
                depth[child] = depth[node] + 1;
                order.push_back(child);
            }
    }
    height[nullptr] = -1;
    TreeNode* target = nullptr;
    for (int i = (int)order.size() - 1; i >= 0; i--) {
        TreeNode* node = order[i];
        height[node] = 1 + max(height[node->left], height[node->right]);
        if (node->val == x) target = node;
    }
    int swaps = 0;
    TreeNode* below = target;
    for (TreeNode* node = parent[target]; node; node = parent[node]) {
        TreeNode* other = below == node->left ? node->right : node->left;
        int need = depth[target] - depth[node] - 1;
        if (below == node->left && height[other] >= need) swaps++;  // viz: look
        below = node;
    }
    return {swaps};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    vector<int> a(m);
    for (int& v : a) cin >> v;
    TreeNode* root = build(a);
    int x;
    cin >> x;
    vector<int> answer = minSwaps(root, x);
    for (size_t i = 0; i < answer.size(); i++) cout << (i ? " " : "") << answer[i];
    cout << '\n';
    return 0;
}

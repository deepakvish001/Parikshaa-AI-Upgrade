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

const int LIMIT = 100001;
// fills up[] with parent numbers (0 for the top) and returns the numbers from the top downwards
vector<int> scan(TreeNode* root, vector<int>& up) {
    vector<TreeNode*> q = {root};
    vector<int> order = {root->val};
    up[root->val] = 0;
    for (size_t h = 0; h < q.size(); h++)
        for (TreeNode* child : {q[h]->left, q[h]->right})
            if (child) {
                up[child->val] = q[h]->val;
                q.push_back(child);
                order.push_back(child->val);
            }
    return order;
}

// Return {node, total}: the node with the smallest sum of distances to a, b and c, and that sum.
pair<int, int> bestHouse(TreeNode* root, int a, int b, int c) {
    vector<int> up(LIMIT, 0);
    vector<int> order = scan(root, up);
    vector<int> depth(LIMIT, -1);
    for (int v : order) depth[v] = depth[up[v]] + 1;
    int best = 0, apartSum = 0;
    int pairs[3][2] = {{a, b}, {b, c}, {a, c}};
    for (auto& two : pairs) {
        int p = two[0], q = two[1];
        while (p != q) {
            if (depth[p] >= depth[q]) {
                p = up[p];  // viz: climb_first
            } else {
                q = up[q];  // viz: climb_second
            }
        }
        apartSum += depth[two[0]] + depth[two[1]] - 2 * depth[p];
        if (depth[p] > depth[best]) {
            best = p;  // viz: deeper
        }
    }
    return {best, apartSum / 2};
}

int main() {
    int m;
    cin >> m;
    vector<int> a(m);
    for (int& v : a) cin >> v;
    TreeNode* root = build(a);
    int x, y, z;
    cin >> x >> y >> z;
    auto [house, total] = bestHouse(root, x, y, z);
    cout << house << ' ' << total << '\n';
    return 0;
}

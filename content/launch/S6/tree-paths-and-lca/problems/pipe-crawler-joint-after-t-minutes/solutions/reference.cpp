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

// Return the node reached after t steps on the path from a to b (b if the path is shorter).
int jointAfter(TreeNode* root, int a, int b, int t) {
    vector<int> up(LIMIT, 0);
    scan(root, up);
    vector<int> left, right;
    for (int v = a; v != 0; v = up[v]) {
        left.push_back(v);  // viz: from_a
    }
    for (int v = b; v != 0; v = up[v]) {
        right.push_back(v);  // viz: from_b
    }
    int turn = 0;
    while (!left.empty() && !right.empty() && left.back() == right.back()) {
        turn = left.back();  // viz: cut
        left.pop_back();
        right.pop_back();
    }
    left.push_back(turn);
    left.insert(left.end(), right.rbegin(), right.rend());
    return left[min(t, (int)left.size() - 1)];
}

int main() {
    int m;
    cin >> m;
    vector<int> a(m);
    for (int& v : a) cin >> v;
    TreeNode* root = build(a);
    int x, y, t;
    cin >> x >> y >> t;
    cout << jointAfter(root, x, y, t) << '\n';
    return 0;
}

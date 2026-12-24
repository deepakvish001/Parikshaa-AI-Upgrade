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

// the lower end of every road on the way from x to y
vector<int> roadEnds(const vector<int>& up, int x, int y) {
    vector<int> left, right;
    for (; x != 0; x = up[x]) left.push_back(x);
    for (; y != 0; y = up[y]) right.push_back(y);
    while (!left.empty() && !right.empty() && left.back() == right.back()) {
        left.pop_back();
        right.pop_back();
    }
    left.insert(left.end(), right.begin(), right.end());
    return left;
}

// Return the number of edges that lie on both the a-b path and the c-d path.
int sharedRoads(TreeNode* root, int a, int b, int c, int d) {
    vector<int> up(LIMIT, 0);
    scan(root, up);
    vector<int> first = roadEnds(up, a, b);
    vector<int> second = roadEnds(up, c, d);
    vector<bool> used(LIMIT, false);
    for (int v : first) used[v] = true;
    int shared = 0;
    for (int v : second) {
        shared += used[v];  // viz: compare
    }
    return shared;
}

int main() {
    int m;
    cin >> m;
    vector<int> a(m);
    for (int& v : a) cin >> v;
    TreeNode* root = build(a);
    int p, q, r, s;
    cin >> p >> q >> r >> s;
    cout << sharedRoads(root, p, q, r, s) << '\n';
    return 0;
}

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

// the numbers directly joined to every number
vector<vector<int>> links(const vector<int>& up, const vector<int>& order) {
    vector<vector<int>> near(LIMIT);
    for (size_t i = 1; i < order.size(); i++) {
        near[order[i]].push_back(up[order[i]]);
        near[up[order[i]]].push_back(order[i]);
    }
    return near;
}

// Return the time the farthest node is reached: 1 per step down, u per step up.
int lastDye(TreeNode* root, int s, int u) {
    vector<int> up(LIMIT, 0);
    vector<int> order = scan(root, up);
    auto near = links(up, order);
    vector<int> minute(LIMIT, -1);
    minute[s] = 0;
    vector<int> reached = {s};
    int last = 0;
    for (size_t h = 0; h < reached.size(); h++) {
        int v = reached[h];
        for (int w : near[v]) {
            if (minute[w] >= 0) continue;
            minute[w] = minute[v] + (w == up[v] ? u : 1);
            last = max(last, minute[w]);
            reached.push_back(w);  // viz: wet
        }
    }
    return last;
}

int main() {
    int m;
    cin >> m;
    vector<int> a(m);
    for (int& v : a) cin >> v;
    TreeNode* root = build(a);
    int s, u;
    cin >> s >> u;
    cout << lastDye(root, s, u) << '\n';
    return 0;
}

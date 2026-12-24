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

// Return {node, total}: the lowest node above all homes, and the sum of their distances to it.
pair<int, int> meetingPlace(TreeNode* root, const vector<int>& homes) {
    vector<int> up(LIMIT, 0);
    vector<int> order = scan(root, up);
    vector<int> have(LIMIT, 0);
    for (int h : homes) have[h] = 1;
    int k = homes.size(), meet = 0, total = 0;
    for (int i = (int)order.size() - 1; i >= 0; i--) {
        int v = order[i];
        if (have[v] == k && meet == 0) meet = v;
        if (have[v] < k) total += have[v];
        if (up[v]) {
            have[up[v]] += have[v];  // viz: carry
        }
    }
    return {meet, total};
}

int main() {
    int m;
    cin >> m;
    vector<int> a(m);
    for (int& v : a) cin >> v;
    TreeNode* root = build(a);
    int k;
    cin >> k;
    vector<int> homes(k);
    for (int& h : homes) cin >> h;
    auto [meet, total] = meetingPlace(root, homes);
    cout << meet << ' ' << total << '\n';
    return 0;
}

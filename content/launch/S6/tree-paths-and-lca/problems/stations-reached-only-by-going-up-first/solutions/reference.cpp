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

// Return the sorted nodes k edges from s whose path from s starts at its parent.
vector<int> upFirst(TreeNode* root, int s, int k) {
    vector<int> up(LIMIT, 0);
    vector<int> order = scan(root, up);
    auto near = links(up, order);
    vector<int> ring;
    if (up[s]) ring.push_back(up[s]);
    vector<bool> seen(LIMIT, false);
    seen[s] = seen[up[s]] = true;
    int done = 1;
    while (!ring.empty() && done < k) {
        vector<int> nxt;
        for (int v : ring)
            for (int w : near[v])
                if (!seen[w]) {
                    seen[w] = true;
                    nxt.push_back(w);
                }
        ring = nxt;
        done++;  // viz: round
    }
    sort(ring.begin(), ring.end());
    return ring;
}

int main() {
    int m;
    cin >> m;
    vector<int> a(m);
    for (int& v : a) cin >> v;
    TreeNode* root = build(a);
    int s, k;
    cin >> s >> k;
    vector<int> found = upFirst(root, s, k);
    if (found.empty()) cout << -1;
    for (int v : found) cout << v << ' ';
    cout << '\n';
    return 0;
}

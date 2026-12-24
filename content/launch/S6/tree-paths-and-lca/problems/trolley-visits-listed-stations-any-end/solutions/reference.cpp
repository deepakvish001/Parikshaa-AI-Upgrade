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

// Return the length of the shortest walk from s that visits all wanted nodes and may end anywhere.
int shortestRide(TreeNode* root, int s, const vector<int>& wanted) {
    vector<int> up(LIMIT, 0);
    vector<int> order = scan(root, up);
    auto near = links(up, order);
    vector<int> back(LIMIT, 0), far(LIMIT, -1);
    far[s] = 0;
    vector<int> q = {s};
    for (size_t h = 0; h < q.size(); h++) {
        int v = q[h];
        for (int w : near[v])
            if (far[w] < 0) {
                far[w] = far[v] + 1;
                back[w] = v;
                q.push_back(w);
            }
    }
    vector<bool> needed(LIMIT, false);
    needed[s] = true;
    int used = 0, longest = 0;
    for (int target : wanted) {
        longest = max(longest, far[target]);
        for (int v = target; !needed[v]; v = back[v]) {
            needed[v] = true;
            used++;  // viz: mark
        }
    }
    return 2 * used - longest;
}

int main() {
    int m;
    cin >> m;
    vector<int> a(m);
    for (int& v : a) cin >> v;
    TreeNode* root = build(a);
    int s, k;
    cin >> s >> k;
    vector<int> wanted(k);
    for (int& v : wanted) cin >> v;
    cout << shortestRide(root, s, wanted) << '\n';
    return 0;
}

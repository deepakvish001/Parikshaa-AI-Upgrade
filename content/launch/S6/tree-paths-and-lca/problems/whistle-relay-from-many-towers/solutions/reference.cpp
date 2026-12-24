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

// distances from start; last gets the last node reached
vector<int> search(const vector<vector<int>>& near, int start, int& last) {
    vector<int> far(LIMIT, -1);
    far[start] = 0;
    vector<int> q = {start};
    for (size_t h = 0; h < q.size(); h++)
        for (int w : near[q[h]])
            if (far[w] < 0) {
                far[w] = far[q[h]] + 1;
                q.push_back(w);
            }
    last = q.back();
    return far;
}

// Return, for every start node, the distance to the node farthest from it.
vector<int> hearTimes(TreeNode* root, const vector<int>& starts) {
    vector<int> up(LIMIT, 0);
    vector<int> order = scan(root, up);
    auto near = links(up, order);
    int firstEnd, secondEnd, unused;
    search(near, order[0], firstEnd);
    vector<int> fromFirst = search(near, firstEnd, secondEnd);
    vector<int> fromSecond = search(near, secondEnd, unused);
    vector<int> answer;
    for (int s : starts) {
        answer.push_back(max(fromFirst[s], fromSecond[s]));  // viz: ask
    }
    return answer;
}

int main() {
    int m;
    cin >> m;
    vector<int> a(m);
    for (int& v : a) cin >> v;
    TreeNode* root = build(a);
    int q;
    cin >> q;
    vector<int> starts(q);
    for (int& s : starts) cin >> s;
    for (int v : hearTimes(root, starts)) cout << v << ' ';
    cout << '\n';
    return 0;
}

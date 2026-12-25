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
// Return, for every village asked about, the first dead-end village served after it, or -1.
vector<int> nextDeadEnds(TreeNode* root, const vector<int>& queries) {
    vector<int> after(100000, -1);
    vector<int> waiting;
    vector<TreeNode*> st;
    TreeNode* node = root;
    while (node || !st.empty()) {
        while (node) {
            st.push_back(node);
            node = node->left;
        }
        node = st.back();
        st.pop_back();
        if (!node->left && !node->right) {
            for (int u : waiting) after[u] = node->val;
            waiting.clear();
        }
        waiting.push_back(node->val);  // viz: take
        node = node->right;
    }
    vector<int> answer;
    vector<int> own(100000, 0);
    vector<TreeNode*> todo = {root};
    while (!todo.empty()) {
        TreeNode* p = todo.back();
        todo.pop_back();
        if (!p->left && !p->right) own[p->val] = 1;
        if (p->left) todo.push_back(p->left);
        if (p->right) todo.push_back(p->right);
    }
    for (int x : queries) answer.push_back(own[x] ? x : after[x]);
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    vector<int> a(m);
    for (int& v : a) cin >> v;
    int count_q;
    cin >> count_q;
    vector<int> queries(count_q);
    for (int& v : queries) cin >> v;
    TreeNode* root = build(a);
    vector<int> answer = nextDeadEnds(root, queries);
    for (size_t i = 0; i < answer.size(); i++) cout << (i ? " " : "") << answer[i];
    cout << '\n';
    return 0;
}

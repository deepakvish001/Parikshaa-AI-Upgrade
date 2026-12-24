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

// Return, for every village asked about, the village served right after it, or -1.
vector<int> nextVillages(TreeNode* root, const vector<int>& queries) {
    vector<int> after(100000, -1);
    vector<TreeNode*> st;
    TreeNode* node = root;
    int last = 0;
    while (node || !st.empty()) {
        while (node) {
            st.push_back(node);
            node = node->left;
        }
        node = st.back();
        st.pop_back();
        if (last) after[last] = node->val;  // viz: take
        last = node->val;
        node = node->right;
    }
    vector<int> answer;
    int first = 0;
    for (TreeNode* p = root; p; p = p->left) first = p->val;
    for (int x : queries) answer.push_back(after[x] == -1 ? first : after[x]);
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
    vector<int> answer = nextVillages(root, queries);
    for (size_t i = 0; i < answer.size(); i++) cout << (i ? " " : "") << answer[i];
    cout << '\n';
    return 0;
}

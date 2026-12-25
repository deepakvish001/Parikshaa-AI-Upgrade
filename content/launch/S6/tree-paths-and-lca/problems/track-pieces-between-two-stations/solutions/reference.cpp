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

// Return the number of edges on the path between nodes a and b.
int piecesBetween(TreeNode* root, int a, int b) {
    vector<int> up(LIMIT, 0);
    scan(root, up);
    vector<int> stepsFromA(LIMIT, -1);
    int step = 0;
    for (int v = a; v != 0; v = up[v]) {
        stepsFromA[v] = step++;  // viz: mark
    }
    int v = b, total = 0;
    while (stepsFromA[v] < 0) {
        v = up[v];
        total++;  // viz: climb
    }
    return total + stepsFromA[v];
}

int main() {
    int m;
    cin >> m;
    vector<int> a(m);
    for (int& v : a) cin >> v;
    TreeNode* root = build(a);
    int x, y;
    cin >> x >> y;
    cout << piecesBetween(root, x, y) << '\n';
    return 0;
}

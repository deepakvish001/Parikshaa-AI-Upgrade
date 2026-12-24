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
const int BIG = 1000000;

int cost(TreeNode* a, TreeNode* b) {
    if (!a || !b) return a == b ? 0 : BIG;
    if (a->val != b->val) return BIG;
    int keep = cost(a->left, b->left) + cost(a->right, b->right);
    int turn = 1 + cost(a->left, b->right) + cost(a->right, b->left);
    int best = min(min(keep, turn), BIG);  // viz: pair
    return best;
}

// Return the fewest child swaps that turn the first tree into the second, or -1.
int fewestSwaps(TreeNode* first, TreeNode* second) {
    int answer = cost(first, second);
    return answer >= BIG ? -1 : answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m0;
    cin >> m0;
    vector<int> a0(m0);
    for (int& v : a0) cin >> v;
    TreeNode* first = build(a0);
    int m1;
    cin >> m1;
    vector<int> a1(m1);
    for (int& v : a1) cin >> v;
    TreeNode* second = build(a1);
    cout << fewestSwaps(first, second) << '\n';
    return 0;
}

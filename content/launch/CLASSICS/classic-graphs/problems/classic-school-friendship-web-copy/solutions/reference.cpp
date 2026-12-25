#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    vector<Node*> neighbors;
};

// Return the copy of this node; every node reachable from it must be copied.
Node* cloneGraph(Node* node) {
    vector<Node*> copies(10001, nullptr);  // values are at most 10000
    copies[node->val] = new Node{node->val, {}};
    vector<Node*> order = {node};
    for (size_t at = 0; at < order.size(); at++) {
        Node* old = order[at];
        for (Node* other : old->neighbors) {
            if (copies[other->val] == nullptr) {
                copies[other->val] = new Node{other->val, {}};
                order.push_back(other);  // viz: make
            }
            copies[old->val]->neighbors.push_back(copies[other->val]);  // viz: link
        }
    }
    return copies[node->val];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<Node*> nodes(n + 1);
    unordered_set<Node*> originals;
    for (int i = 0; i <= n; i++) {
        nodes[i] = new Node{i, {}};
        originals.insert(nodes[i]);
    }
    for (int k = 0; k < m; k++) {
        int a, b;
        cin >> a >> b;
        nodes[a]->neighbors.push_back(nodes[b]);
        nodes[b]->neighbors.push_back(nodes[a]);
    }
    Node* copy = cloneGraph(nodes[1]);
    vector<Node*> found(n + 1, nullptr), order;
    bool good = copy != nullptr && !originals.count(copy) && copy->val == 1;
    if (good) {
        found[1] = copy;
        order.push_back(copy);
    }
    for (size_t at = 0; good && at < order.size(); at++) {
        for (Node* y : order[at]->neighbors) {
            if (y == nullptr || originals.count(y) || y->val < 1 || y->val > n || (found[y->val] && found[y->val] != y)) {
                good = false;
                break;
            }
            if (!found[y->val]) {
                found[y->val] = y;
                order.push_back(y);
            }
        }
    }
    if (!good || (int)order.size() != n) {
        cout << "not a deep copy\n";
        return 0;
    }
    for (int i = 1; i <= n; i++) {
        vector<int> values;
        for (Node* y : found[i]->neighbors) values.push_back(y->val);
        sort(values.begin(), values.end());
        cout << values.size();
        for (int v : values) cout << ' ' << v;
        cout << '\n';
    }
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
};

static void build(int k, int at, Node*& cur, vector<int>& out) {
    if (k == 0) return;
    int lo = k / 2;
    build(lo, at + 1, cur, out);
    out[at] = cur->val;  // viz: place
    cur = cur->next;
    build(k - 1 - lo, at + 1 + lo, cur, out);
}

// head is the first node of the sorted list. Return the preorder.
vector<int> balancedPreorder(Node* head) {
    int count = 0;
    for (Node* p = head; p; p = p->next) count++;
    vector<int> out(count);
    Node* cur = head;
    build(count, 0, cur, out);
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<Node> nodes(n);
    for (int i = 0; i < n; i++) {
        cin >> nodes[i].val;
        nodes[i].next = i + 1 < n ? &nodes[i + 1] : nullptr;
    }
    for (int x : balancedPreorder(&nodes[0])) cout << x << ' ';
    cout << '\n';
    return 0;
}

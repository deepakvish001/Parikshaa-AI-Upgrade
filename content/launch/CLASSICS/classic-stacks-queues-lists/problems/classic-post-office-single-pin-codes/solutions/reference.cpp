#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
};

// Unlink every code that appears more than once. Return the new head.
Node* keepSingles(Node* head) {
    Node dummy{0, head};
    Node* prev = &dummy;
    while (prev->next) {
        Node* node = prev->next;
        if (node->next && node->next->val == node->val) {
            int bad = node->val;
            while (node && node->val == bad) node = node->next;
            prev->next = node;  // viz: skip
        } else {
            prev = node;  // viz: keep
        }
    }
    return dummy.next;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<Node> pool(n);
    for (int i = 0; i < n; i++) {
        cin >> pool[i].val;
        pool[i].next = nullptr;
        if (i) pool[i - 1].next = &pool[i];
    }
    Node* node = keepSingles(n ? &pool[0] : nullptr);
    if (!node) cout << '-';
    for (; node; node = node->next) cout << node->val << ' ';
    cout << '\n';
    return 0;
}

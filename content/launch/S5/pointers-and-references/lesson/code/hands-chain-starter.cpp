#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
};

// Build a chain with the values in the same order as given.
// Use new for each node and keep a tail pointer, so each add is O(1).
Node* buildChain(const vector<int>& vals) {
    // TODO: your code here
    return nullptr;
}

int main() {
    int n;
    cin >> n;
    vector<int> vals(n);
    for (int& v : vals) cin >> v;
    Node* head = buildChain(vals);

    long long sum = 0;
    for (Node* cur = head; cur != nullptr; cur = cur->next) {
        cout << cur->val << " -> ";
        sum += cur->val;
    }
    cout << "null\n" << sum << "\n";

    while (head != nullptr) {
        Node* nxt = head->next;
        delete head;
        head = nxt;
    }
    return 0;
}

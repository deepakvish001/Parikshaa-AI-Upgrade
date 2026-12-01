#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
};

// Reverse every full group of k nodes (1 <= k <= length) and return the new head.
// A last group with fewer than k nodes stays in its order. O(1) extra space.
Node* reverseKGroup(Node* head, int k) {
    // TODO: a dummy, then for each full group: check k nodes exist, reverse them, stitch both ends
    return head;
}

int main() {
    int n;
    cin >> n;
    Node dummy{0, nullptr};
    Node* tail = &dummy;
    for (int i = 0; i < n; i++) {
        int v;
        cin >> v;
        tail->next = new Node{v, nullptr};
        tail = tail->next;
    }
    int k;
    cin >> k;
    Node* head = reverseKGroup(dummy.next, k);

    string out;
    for (Node* cur = head; cur != nullptr; cur = cur->next) out += to_string(cur->val) + " -> ";
    out += "null\n";
    cout << out;

    while (head != nullptr) { Node* nxt = head->next; delete head; head = nxt; }
    return 0;
}

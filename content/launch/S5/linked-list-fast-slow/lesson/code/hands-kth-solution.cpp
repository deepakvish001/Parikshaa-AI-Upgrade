#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
};

// Remove the k-th node from the end (1 <= k <= length), free it, and return the new head.
Node* removeKthFromEnd(Node* head, int k) {
    Node dummy{0, head};
    Node* lead = &dummy;
    Node* trail = &dummy;
    for (int i = 0; i < k; i++) lead = lead->next;   // gap of k nodes
    while (lead->next != nullptr) {                   // lead stops on the tail
        lead = lead->next;
        trail = trail->next;
    }
    Node* gone = trail->next;                         // trail is the node before it
    trail->next = gone->next;
    delete gone;
    return dummy.next;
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
    Node* head = removeKthFromEnd(dummy.next, k);

    string out;
    for (Node* cur = head; cur != nullptr; cur = cur->next) out += to_string(cur->val) + " -> ";
    out += "null\n";
    cout << out;

    while (head != nullptr) { Node* nxt = head->next; delete head; head = nxt; }
    return 0;
}

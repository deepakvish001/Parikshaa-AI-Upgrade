#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
};

// Remove every node whose value is x, free each removed node, and return the new head.
Node* removeAll(Node* head, int x) {
    Node dummy{0, head};
    Node* prev = &dummy;
    while (prev->next != nullptr) {
        if (prev->next->val == x) {
            Node* gone = prev->next;
            prev->next = gone->next;
            delete gone;
        } else {
            prev = prev->next;
        }
    }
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
    int x;
    cin >> x;
    Node* head = removeAll(dummy.next, x);

    string out;
    for (Node* cur = head; cur != nullptr; cur = cur->next) out += to_string(cur->val) + " -> ";
    out += "null\n";
    cout << out;

    while (head != nullptr) { Node* nxt = head->next; delete head; head = nxt; }
    return 0;
}

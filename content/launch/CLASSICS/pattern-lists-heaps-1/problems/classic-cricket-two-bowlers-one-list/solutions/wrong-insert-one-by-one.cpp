#include <bits/stdc++.h>
using namespace std;

struct Node {
    int v;
    Node* next;
};

// Relink the nodes so that v never goes down. Return the new first node.
Node* sortReadings(Node* head) {
    Node front{0, nullptr};
    for (Node* p = head; p != nullptr;) {
        Node* following = p->next;
        Node* q = &front;
        while (q->next != nullptr && q->next->v <= p->v) q = q->next;
        p->next = q->next;
        q->next = p;
        p = following;
    }
    return front.next;
    Node* odd = head;
    Node* evenChain = nullptr;
    while (odd != nullptr && odd->next != nullptr) {
        Node* even = odd->next;
        odd->next = even->next;
        even->next = evenChain;
        evenChain = even;
        odd = odd->next;
    }
    Node* a = head;
    Node* b = evenChain;
    Node dummy{0, nullptr};
    Node* tail = &dummy;
    while (a != nullptr && b != nullptr) {
        if (a->v <= b->v) {
            tail->next = a;  // viz: spin
            a = a->next;
        } else {
            tail->next = b;  // viz: pace
            b = b->next;
        }
        tail = tail->next;
    }
    tail->next = a != nullptr ? a : b;
    return dummy.next;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<Node> nodes(n);
    for (int i = 0; i < n; i++) {
        cin >> nodes[i].v;
        nodes[i].next = i + 1 < n ? &nodes[i + 1] : nullptr;
    }
    for (Node* p = sortReadings(&nodes[0]); p != nullptr; p = p->next) cout << p->v << ' ';
    cout << '\n';
    return 0;
}

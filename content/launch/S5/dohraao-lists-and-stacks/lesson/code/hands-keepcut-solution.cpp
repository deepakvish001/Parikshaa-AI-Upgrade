#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
    Node(int v) : val(v), next(nullptr) {}
};

// Keep m nodes, delete the next d nodes, and repeat until the list ends.
// Free every deleted node with delete. Return the head.
Node* keepCut(Node* head, int m, int d) {
    Node* cur = head;
    while (cur != nullptr) {
        for (int i = 1; i < m && cur->next != nullptr; i++) cur = cur->next;   // last kept node
        Node* gone = cur->next;
        for (int i = 0; i < d && gone != nullptr; i++) {
            Node* nxt = gone->next;   // save next before delete
            delete gone;
            gone = nxt;
        }
        cur->next = gone;             // join around the cut
        cur = gone;
    }
    return head;
}

int main() {
    int n, m, d;
    cin >> n >> m >> d;
    Node dummy(0);
    Node* tail = &dummy;
    for (int i = 0; i < n; i++) {
        int v;
        cin >> v;
        tail->next = new Node(v);
        tail = tail->next;
    }
    Node* head = keepCut(dummy.next, m, d);
    for (Node* p = head; p != nullptr; p = p->next) cout << p->val << (p->next ? " " : "");
    cout << "\n";
    while (head != nullptr) { Node* nxt = head->next; delete head; head = nxt; }
    return 0;
}

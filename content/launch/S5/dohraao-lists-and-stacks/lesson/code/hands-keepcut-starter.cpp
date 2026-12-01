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
    // TODO: walk m - 1 steps, then delete up to d nodes after that node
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

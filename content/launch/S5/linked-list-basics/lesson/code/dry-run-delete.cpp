#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
};

string name(Node* p, Node* dummy) {
    if (p == nullptr) return "null";
    if (p == dummy) return "dummy";
    return to_string(p->val);
}

void show(Node* head) {
    cout << "list: ";
    for (Node* cur = head; cur != nullptr; cur = cur->next) cout << cur->val << " -> ";
    cout << "null\n";
}

int main() {
    // Build 1 -> 2 -> 3 -> 4 behind a dummy node.
    Node dummy{0, nullptr};
    Node* tail = &dummy;
    for (int v : {1, 2, 3, 4}) { tail->next = new Node{v, nullptr}; tail = tail->next; }
    show(dummy.next);

    // Delete the node with value 3. prev walks one step behind cur.
    int x = 3;
    Node* prev = &dummy;
    Node* cur = dummy.next;
    while (cur != nullptr && cur->val != x) {
        cout << "prev = " << name(prev, &dummy) << ", cur = " << name(cur, &dummy) << ": keep going\n";
        prev = cur;
        cur = cur->next;
    }
    cout << "prev = " << name(prev, &dummy) << ", cur = " << name(cur, &dummy) << ": found " << x << "\n";
    if (cur != nullptr) {
        prev->next = cur->next;                // jump over cur
        cout << "prev->next = " << name(prev->next, &dummy) << "\n";
        delete cur;                            // free it, then forget the address
        cur = nullptr;
    }
    show(dummy.next);                          // the head is dummy.next

    Node* p = dummy.next;
    while (p != nullptr) { Node* nxt = p->next; delete p; p = nxt; }
    return 0;
}

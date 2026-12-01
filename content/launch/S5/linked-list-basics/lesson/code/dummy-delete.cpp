#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
};

void show(const string& what, Node* head) {
    cout << what << ": ";
    for (Node* cur = head; cur != nullptr; cur = cur->next) cout << cur->val << " -> ";
    cout << "null\n";
}

Node* build(const vector<int>& vals) {
    Node dummy{0, nullptr};
    Node* tail = &dummy;                       // with a dummy, tail is never null
    for (int v : vals) { tail->next = new Node{v, nullptr}; tail = tail->next; }
    return dummy.next;
}

// With a dummy in front, the head is just "the node after dummy".
// No special case: prev always exists.
Node* deleteValue(Node* head, int x) {
    Node dummy{0, head};
    Node* prev = &dummy;
    while (prev->next != nullptr && prev->next->val != x) prev = prev->next;
    if (prev->next != nullptr) {
        Node* gone = prev->next;
        prev->next = gone->next;
        delete gone;
    }
    return dummy.next;                         // the head may have changed
}

Node* deleteAt(Node* head, int pos) {
    Node dummy{0, head};
    Node* prev = &dummy;                       // dummy is "index -1"
    for (int i = 0; i < pos && prev->next != nullptr; i++) prev = prev->next;
    if (pos >= 0 && prev->next != nullptr) {
        Node* gone = prev->next;
        prev->next = gone->next;
        delete gone;
    }
    return dummy.next;
}

// Remove every node with value x. prev moves only when we keep a node.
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

void freeList(Node* head) {
    while (head != nullptr) { Node* nxt = head->next; delete head; head = nxt; }
}

int main() {
    Node* head = build({5, 1, 5, 2, 5, 3});
    show("start", head);
    head = deleteValue(head, 5);               // the head itself goes
    show("delete value 5", head);
    head = deleteAt(head, 4);                  // the last node goes
    show("delete index 4", head);
    head = removeAll(head, 5);
    show("remove all 5", head);
    head = deleteAt(head, 7);                  // no index 7: nothing happens
    show("delete index 7", head);
    head = removeAll(head, 1);
    head = removeAll(head, 2);
    show("remove all 1 and 2", head);
    head = deleteValue(head, 2);               // deleting from an empty list is safe
    show("delete value 2", head);
    freeList(head);
    return 0;
}

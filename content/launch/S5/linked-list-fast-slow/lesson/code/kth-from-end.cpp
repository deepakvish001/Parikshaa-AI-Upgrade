#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
};

void printList(Node* head) {
    for (Node* cur = head; cur != nullptr; cur = cur->next) cout << cur->val << " -> ";
    cout << "null\n";
}

// The k-th node from the end (k = 1 is the tail), or nullptr if the list is shorter than k.
Node* kthFromEnd(Node* head, int k) {
    Node* lead = head;
    for (int i = 0; i < k; i++) {          // open a gap of k nodes
        if (lead == nullptr) return nullptr;
        lead = lead->next;
    }
    Node* trail = head;
    while (lead != nullptr) {              // move both until lead falls off
        lead = lead->next;
        trail = trail->next;
    }
    return trail;
}

// Remove the k-th node from the end (1 <= k <= length). trail stops one node BEFORE it.
Node* removeKthFromEnd(Node* head, int k) {
    Node dummy{0, head};
    Node* lead = &dummy;
    Node* trail = &dummy;
    for (int i = 0; i < k; i++) lead = lead->next;
    while (lead->next != nullptr) {
        lead = lead->next;
        trail = trail->next;
    }
    Node* gone = trail->next;
    trail->next = gone->next;
    delete gone;
    return dummy.next;
}

int main() {
    Node dummy{0, nullptr};
    Node* tail = &dummy;
    for (int v : {10, 20, 30, 40, 50, 60}) { tail->next = new Node{v, nullptr}; tail = tail->next; }
    Node* head = dummy.next;
    printList(head);
    for (int k : {1, 3, 6, 7}) {
        Node* p = kthFromEnd(head, k);
        cout << "k = " << k << " from the end: ";
        if (p == nullptr) cout << "the list is too short\n";
        else cout << p->val << "\n";
    }
    head = removeKthFromEnd(head, 2);
    cout << "remove 2nd from end: ";
    printList(head);
    head = removeKthFromEnd(head, 5);
    cout << "remove 5th from end: ";
    printList(head);
    head = removeKthFromEnd(head, 1);
    cout << "remove 1st from end: ";
    printList(head);

    while (head != nullptr) { Node* nxt = head->next; delete head; head = nxt; }
    return 0;
}

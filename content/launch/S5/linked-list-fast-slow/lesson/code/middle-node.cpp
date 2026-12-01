#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
};

// Build 1 -> 2 -> ... -> n and return the head.
Node* build(int n) {
    Node dummy{0, nullptr};
    Node* tail = &dummy;
    for (int v = 1; v <= n; v++) { tail->next = new Node{v, nullptr}; tail = tail->next; }
    return dummy.next;
}

// fast && fast->next: on an even length, slow stops on the SECOND middle.
Node* secondMiddle(Node* head) {
    Node* slow = head;
    Node* fast = head;
    while (fast != nullptr && fast->next != nullptr) {
        slow = slow->next;
        fast = fast->next->next;
    }
    return slow;
}

// fast->next && fast->next->next: on an even length, slow stops on the FIRST middle.
Node* firstMiddle(Node* head) {
    if (head == nullptr) return nullptr;
    Node* slow = head;
    Node* fast = head;
    while (fast->next != nullptr && fast->next->next != nullptr) {
        slow = slow->next;
        fast = fast->next->next;
    }
    return slow;
}

int main() {
    for (int n = 1; n <= 6; n++) {
        Node* head = build(n);
        cout << "n = " << n << ": second middle " << secondMiddle(head)->val
             << ", first middle " << firstMiddle(head)->val << "\n";
        while (head != nullptr) { Node* nxt = head->next; delete head; head = nxt; }
    }
    cout << "empty list: " << (secondMiddle(nullptr) == nullptr ? "no middle" : "a node") << "\n";
    return 0;
}

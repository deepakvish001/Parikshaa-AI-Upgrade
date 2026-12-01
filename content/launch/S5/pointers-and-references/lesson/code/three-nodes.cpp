#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
};

// Walk from head to the end and print every value.
void printList(Node* head) {
    for (Node* cur = head; cur != nullptr; cur = cur->next) {
        cout << cur->val << " -> ";
    }
    cout << "null\n";
}

int main() {
    // Make three separate nodes, then join them: a -> b -> c.
    Node* a = new Node{10, nullptr};
    Node* b = new Node{20, nullptr};
    Node* c = new Node{30, nullptr};
    a->next = b;
    b->next = c;
    Node* head = a;
    printList(head);

    // Count and add while walking.
    int count = 0, sum = 0;
    for (Node* cur = head; cur != nullptr; cur = cur->next) {
        count++;
        sum += cur->val;
    }
    cout << "count = " << count << ", sum = " << sum << "\n";

    // Put a new node in front: it points to the old head, then head moves to it.
    Node* front = new Node{5, head};
    head = front;
    printList(head);

    // Find the first node with value 20 and change it through the found pointer.
    Node* found = head;
    while (found != nullptr && found->val != 20) found = found->next;
    if (found != nullptr) found->val = 25;
    printList(head);
    cout << "b->val is now " << b->val << "\n";

    // Free every node: save next before you delete the current one.
    Node* cur = head;
    while (cur != nullptr) {
        Node* nxt = cur->next;
        delete cur;
        cur = nxt;
    }
    head = nullptr;
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

// One box of the chain: a value and the address of the next box.
struct Node {
    int val;
    Node* next;
};

int main() {
    // Three separate nodes, each made with new on the heap.
    Node* a = new Node{10, nullptr};
    Node* b = new Node{20, nullptr};
    Node* c = new Node{30, nullptr};

    // Join them: a -> b -> c. Now we only need the address of the first node.
    a->next = b;
    b->next = c;
    Node* head = a;

    // Walk from head to the end and print every value.
    for (Node* cur = head; cur != nullptr; cur = cur->next) cout << cur->val << " -> ";
    cout << "null\n";

    // The tail is the node whose next is nullptr. Walk until we reach it.
    Node* tail = head;
    while (tail->next != nullptr) tail = tail->next;
    cout << "head holds " << head->val << ", tail holds " << tail->val << "\n";
    cout << "head->next->val = " << head->next->val << "\n";
    cout << "tail->next is " << (tail->next == nullptr ? "null" : "a node") << "\n";

    // Free every node: save next before delete, or we read freed memory.
    while (head != nullptr) {
        Node* nxt = head->next;
        delete head;
        head = nxt;
    }
    return 0;
}

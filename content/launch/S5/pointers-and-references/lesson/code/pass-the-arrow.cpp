#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
};

// p is a copy of the caller's pointer. Changing the object it points to is seen outside.
void changeObject(Node* p) {
    p->val = 99;
}

// Making the copy point somewhere else changes only the copy.
void reassignCopy(Node* p) {
    p = new Node{-1, nullptr};
    delete p;   // the caller never sees this node, so free it here
}

// Node*& is a reference to the caller's pointer itself: now reassigning is seen outside.
void reassignReal(Node*& p, Node* target) {
    p = target;
}

int main() {
    Node* first = new Node{5, nullptr};
    Node* other = new Node{8, nullptr};

    changeObject(first);
    cout << "after changeObject: " << first->val << "\n";
    reassignCopy(first);
    cout << "after reassignCopy: " << first->val << "\n";

    Node* q = first;
    cout << "q == first (same object): " << (q == first ? "true" : "false") << "\n";
    Node* twin = new Node{99, nullptr};
    cout << "twin == first: " << (twin == first ? "true" : "false") << "\n";
    cout << "same value: " << (twin->val == first->val ? "true" : "false") << "\n";

    reassignReal(q, other);
    cout << "q now holds " << q->val << ", first still holds " << first->val << "\n";

    delete first;
    delete other;
    delete twin;
    return 0;
}

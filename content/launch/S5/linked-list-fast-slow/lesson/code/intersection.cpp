#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
};

vector<Node*> owned;  // every node we create, so we can free shared nodes exactly once

// Build a chain of the given values, ending in rest (the shared part, or nullptr).
Node* chain(vector<int> vals, Node* rest) {
    Node* head = rest;
    for (int i = (int)vals.size() - 1; i >= 0; i--) {
        head = new Node{vals[i], head};
        owned.push_back(head);
    }
    return head;
}

int length(Node* h) {
    int n = 0;
    for (; h != nullptr; h = h->next) n++;
    return n;
}

// Way 1: move the longer list ahead by the difference, then walk both together.
Node* meetByLength(Node* a, Node* b) {
    int la = length(a), lb = length(b);
    while (la > lb) { a = a->next; la--; }
    while (lb > la) { b = b->next; lb--; }
    while (a != b) { a = a->next; b = b->next; }  // compare addresses, not values
    return a;
}

// Way 2: each arrow walks its own list, then jumps to the other list's head.
// Both walk lenA + lenB nodes in total, so they line up at the shared node (or both at nullptr).
Node* meetBySwitch(Node* headA, Node* headB, int& moves) {
    Node* a = headA;
    Node* b = headB;
    moves = 0;
    while (a != b) {
        a = (a == nullptr) ? headB : a->next;
        b = (b == nullptr) ? headA : b->next;
        moves++;
    }
    return a;
}

void report(const string& name, Node* x, Node* y) {
    int moves;
    Node* p = meetByLength(x, y);
    Node* q = meetBySwitch(x, y, moves);
    cout << name << ": lengths " << length(x) << " and " << length(y) << ", ";
    if (p == nullptr) cout << "no shared node";
    else cout << "first shared node holds " << p->val;
    cout << ", switch trick agrees: " << (p == q ? "yes" : "no") << ", moves = " << moves << "\n";
}

int main() {
    Node* shared = chain({9, 4, 6}, nullptr);
    Node* A = chain({3, 8, 1}, shared);       // 3 8 1 9 4 6
    Node* B = chain({5, 2}, shared);          // 5 2 9 4 6
    Node* C = chain({3, 8, 1, 9, 4, 6}, nullptr);  // same values as A, but its own nodes
    report("A and B", A, B);
    report("A and C", A, C);
    report("B and B", B, B);
    for (Node* p : owned) delete p;
    return 0;
}

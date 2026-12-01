#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* prev;
    Node* next;
};

Node H{0, nullptr, nullptr}, T{0, nullptr, nullptr};  // the two sentinels

string name(Node* p) {
    if (p == nullptr) return "null";
    if (p == &H) return "H";
    if (p == &T) return "T";
    return to_string(p->val);
}

void walk() {
    cout << "after: forward";
    for (Node* p = H.next; p != &T; p = p->next) cout << " " << p->val;
    cout << ", backward";
    for (Node* p = T.prev; p != &H; p = p->prev) cout << " " << p->val;
    cout << "\n";
}

// Delete x. The same steps for the first, a middle or the last node.
void removeNode(Node* x) {
    Node* p = x->prev;
    Node* n = x->next;
    cout << "delete " << name(x) << ": p = " << name(x) << ".prev = " << name(p)
         << ", n = " << name(x) << ".next = " << name(n) << "\n";
    p->next = n;
    cout << "step 1: p.next = n, so " << name(p) << ".next = " << name(n) << " (was " << name(x) << ")\n";
    n->prev = p;
    cout << "step 2: n.prev = p, so " << name(n) << ".prev = " << name(p) << " (was " << name(x) << ")\n";
    x->prev = x->next = nullptr;
    cout << "step 3: clear " << name(x) << ": " << name(x) << ".prev = null, " << name(x) << ".next = null\n";
    delete x;
}

int main() {
    Node* a = new Node{10, nullptr, nullptr};
    Node* b = new Node{20, nullptr, nullptr};
    Node* c = new Node{30, nullptr, nullptr};
    Node* d = new Node{40, nullptr, nullptr};
    Node* order[] = {&H, a, b, c, d, &T};
    for (int i = 0; i < 6; i++) {
        order[i]->prev = i > 0 ? order[i - 1] : nullptr;
        order[i]->next = i < 5 ? order[i + 1] : nullptr;
    }
    cout << "list: H <-> 10 <-> 20 <-> 30 <-> 40 <-> T\n";
    removeNode(c);   // a middle node
    walk();
    removeNode(a);   // the first real node: no special case, its p is H
    walk();
    delete b;
    delete d;
    return 0;
}

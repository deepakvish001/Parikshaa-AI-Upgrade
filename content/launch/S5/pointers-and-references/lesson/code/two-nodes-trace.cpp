#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
};

// Print a name and then the chain that starts at p.
void show(const string& name, Node* p) {
    cout << name << ": ";
    for (; p != nullptr; p = p->next) cout << p->val << " -> ";
    cout << "null\n";
}

int main() {
    Node* a = new Node{1, nullptr};   // node A
    Node* b = new Node{2, nullptr};   // node B
    show("a", a);
    show("b", b);
    a->next = b;                      // A -> B
    show("a", a);
    Node* c = a;                      // c is a second name for A
    c->val = 7;                       // so this changes A
    show("a", a);
    b = new Node{3, nullptr};         // node C; b moves, A still points to B
    show("b", b);
    a->next->next = b;                // B -> C
    show("a", a);
    c = c->next;                      // c moves one step: now B
    show("c", c);

    // Free the chain A -> B -> C from a.
    while (a != nullptr) {
        Node* nxt = a->next;
        delete a;
        a = nxt;
    }
    return 0;
}

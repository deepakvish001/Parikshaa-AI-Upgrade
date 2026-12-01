#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
};

int main() {
    Node* a = new Node{10, nullptr};   // one Node on the heap; a holds its address
    cout << "a->val = " << a->val << "\n";
    cout << "(*a).val = " << (*a).val << "\n";   // the same thing, longer
    a->val = 15;                                 // change the object through the pointer
    cout << "after a->val = 15: " << a->val << "\n";

    Node* b = new Node{20, nullptr};
    a->next = b;                                 // a's node now points to b's node
    cout << "a->next->val = " << a->next->val << "\n";

    // Always check for nullptr before you follow a pointer.
    if (b->next == nullptr) cout << "b->next is null\n";

    delete b;          // give b's node back
    a->next = nullptr; // a's node pointed there too: clear that link
    b = nullptr;       // and clear b, so nobody uses the freed node
    delete a;
    a = nullptr;
    cout << "both nodes deleted, a and b are null: " << (a == nullptr && b == nullptr ? "yes" : "no") << "\n";
    return 0;
}

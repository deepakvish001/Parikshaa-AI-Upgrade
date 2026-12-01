#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
};

string name(Node* p) { return p ? to_string(p->val) : "null"; }

int main() {
    Node* nodes[4];
    for (int i = 3; i >= 0; i--) nodes[i] = new Node{i + 1, i < 3 ? nodes[i + 1] : nullptr};
    Node* head = nodes[0];
    cout << "list: 1 -> 2 -> 3 -> 4 -> null\n";

    Node* prev = nullptr;
    Node* cur = head;
    cout << "start: prev = null, cur = 1\n";
    int round = 0;
    while (cur != nullptr) {
        Node* next = cur->next;   // save first
        cur->next = prev;         // flip
        prev = cur;
        cur = next;
        round++;
        cout << "round " << round << ": next = " << name(next) << ", " << prev->val << " -> "
             << name(prev->next) << ", prev = " << name(prev) << ", cur = " << name(cur) << "\n";
    }
    cout << "cur is null: stop. new head = prev = " << prev->val << "\n";
    cout << "result:";
    for (Node* p = prev; p != nullptr; p = p->next) cout << " " << p->val << " ->";
    cout << " null\n";
    for (Node* p : nodes) delete p;
    return 0;
}

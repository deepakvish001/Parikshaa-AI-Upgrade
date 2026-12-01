#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
    Node(int v, Node* n) : val(v), next(n) {}
};

int main() {
    Node* head = nullptr;
    for (int v : {40, 30, 20, 10}) head = new Node(v, head);   // 10 -> 20 -> 30 -> 40

    // Trap 1: a nullptr check on every step. Ask for node 6 of a 4-node list.
    Node* p = head;
    int steps = 1;
    while (p != nullptr && steps < 6) { p = p->next; steps++; }
    cout << "node 6: " << (p == nullptr ? "none, the list ends first" : to_string(p->val)) << "\n";

    // Trap 2: stack.top() on an empty stack is undefined. Check empty() first.
    stack<int> s;
    cout << "top: " << (s.empty() ? "empty, not read" : to_string(s.top())) << "\n";

    // Trap 3: compare values, not boxes. Plain int compares by value in C++.
    s.push(1000);
    s.push(1000);
    int a = s.top(); s.pop();
    int b = s.top(); s.pop();
    cout << "two tops 1000 and 1000: " << (a == b ? "equal" : "not equal") << "\n";

    // Trap 4: a stack of pointers must not take a null pointer.
    vector<Node*> ptrs;
    Node* missing = nullptr;
    if (missing != nullptr) ptrs.push_back(missing);
    cout << "null not pushed, size " << ptrs.size() << "\n";

    // Trap 5: the print order of a stack. Bottom to top, then top to bottom.
    vector<int> st = {1, 2, 3};
    cout << "bottom to top [1, 2, 3], top to bottom [" << st[2] << ", " << st[1] << ", " << st[0] << "]\n";

    // Trap 6: delete a node only after you have saved its next.
    int freed = 0;
    while (head != nullptr) {
        Node* nxt = head->next;   // save first; head->next after delete is undefined
        delete head;
        head = nxt;
        freed++;
    }
    cout << "freed " << freed << " nodes, list is " << (head == nullptr ? "empty" : "not empty") << "\n";
    return 0;
}

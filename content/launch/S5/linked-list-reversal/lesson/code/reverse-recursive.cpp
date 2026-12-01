#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
};

Node* build(const vector<int>& a) {
    Node dummy{0, nullptr};
    Node* tail = &dummy;
    for (int v : a) { tail->next = new Node{v, nullptr}; tail = tail->next; }
    return dummy.next;
}

string show(Node* head) {
    string s;
    for (Node* cur = head; cur != nullptr; cur = cur->next) s += to_string(cur->val) + " -> ";
    return s + "null";
}

void freeList(Node* head) {
    while (head != nullptr) { Node* nxt = head->next; delete head; head = nxt; }
}

bool trace = false;
int calls = 0, maxDepth = 0;

// Promise: reverse the list that starts at head and return its new head.
Node* reverseRec(Node* head, int depth) {
    calls++;
    maxDepth = max(maxDepth, depth);
    string pad(2 * (depth - 1), ' ');
    if (head == nullptr || head->next == nullptr) {         // base case: 0 or 1 node
        if (trace) cout << pad << "reverse(" << head->val << "): one node, return it\n";
        return head;
    }
    if (trace) cout << pad << "reverse(" << head->val << "): trust reverse(" << head->next->val << ")\n";
    Node* newHead = reverseRec(head->next, depth + 1);       // leap of faith: the rest is reversed
    Node* second = head->next;                               // still my old next, now the tail of the rest
    second->next = head;                                     // fix link 1: it points back to me
    head->next = nullptr;                                    // fix link 2: I am the new tail
    if (trace) cout << pad << "back in reverse(" << head->val << "): " << second->val << " -> "
                    << head->val << ", " << head->val << " -> null\n";
    return newHead;
}

int main() {
    trace = true;
    Node* head = build({1, 2, 3, 4});
    head = reverseRec(head, 1);
    cout << "result: " << show(head) << "\n";
    freeList(head);

    trace = false;
    for (int n : {0, 1, 6, 1000}) {
        vector<int> a(n);
        iota(a.begin(), a.end(), 1);
        calls = 0; maxDepth = 0;
        head = reverseRec(build(a), 1);
        cout << "n = " << n << ": head " << (head ? to_string(head->val) : "null")
             << ", calls " << calls << ", deepest stack " << maxDepth << "\n";
        freeList(head);
    }
    return 0;
}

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

// The three-pointer dance: save next, flip one arrow, step forward.
Node* reverseList(Node* head) {
    Node* prev = nullptr;
    Node* cur = head;
    while (cur != nullptr) {
        Node* next = cur->next;   // 1. save the rest of the list
        cur->next = prev;         // 2. flip this node's arrow
        prev = cur;               // 3. step prev forward
        cur = next;               // 4. step cur forward
    }
    return prev;                  // prev is the old tail, the new head
}

int main() {
    vector<vector<int>> tests = {{}, {7}, {4, 9}, {1, 2, 3, 4, 5}};
    for (auto& t : tests) {
        Node* head = build(t);
        cout << "before: " << show(head) << "\n";
        head = reverseList(head);
        cout << "after:  " << show(head) << "\n";
        freeList(head);
    }
    // Reversing twice gives the list back.
    Node* head = build({10, 20, 30});
    head = reverseList(reverseList(head));
    cout << "twice:  " << show(head) << "\n";
    freeList(head);
    // A long list: 100000 nodes, one pass, no extra memory.
    vector<int> big(100000);
    iota(big.begin(), big.end(), 1);
    head = reverseList(build(big));
    Node* last = head;
    while (last->next != nullptr) last = last->next;
    cout << "100000 nodes: head " << head->val << ", tail " << last->val << "\n";
    freeList(head);
    return 0;
}

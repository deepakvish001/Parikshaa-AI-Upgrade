#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
};

Node* build(int n) {
    Node dummy{0, nullptr};
    Node* tail = &dummy;
    for (int v = 1; v <= n; v++) { tail->next = new Node{v, nullptr}; tail = tail->next; }
    return dummy.next;
}

string show(Node* head) {
    string s;
    for (Node* cur = head; cur != nullptr; cur = cur->next) s += to_string(cur->val) + " ";
    return s + "|";
}

void freeList(Node* head) {
    while (head != nullptr) { Node* nxt = head->next; delete head; head = nxt; }
}

// Reverse positions l..r (1-based, 1 <= l <= r <= length). One pass, O(1) space.
Node* reverseBetween(Node* head, int l, int r) {
    Node dummy{0, head};
    Node* before = &dummy;                         // the node just before position l
    for (int i = 1; i < l; i++) before = before->next;
    Node* first = before->next;                    // becomes the last node of the reversed part
    Node* prev = nullptr;
    Node* cur = first;
    for (int i = l; i <= r; i++) {                 // the usual dance, r - l + 1 times
        Node* next = cur->next;
        cur->next = prev;
        prev = cur;
        cur = next;
    }
    before->next = prev;                           // stitch: front part -> new start of the block
    first->next = cur;                             // stitch: end of the block -> the rest
    return dummy.next;
}

// Reverse every full group of k nodes. A last group shorter than k stays as it is.
Node* reverseKGroup(Node* head, int k) {
    Node dummy{0, head};
    Node* before = &dummy;
    while (true) {
        Node* check = before;                      // are there k more nodes?
        for (int i = 0; i < k && check != nullptr; i++) check = check->next;
        if (check == nullptr) break;               // fewer than k left: keep them
        Node* first = before->next;
        Node* prev = nullptr;
        Node* cur = first;
        for (int i = 0; i < k; i++) {
            Node* next = cur->next;
            cur->next = prev;
            prev = cur;
            cur = next;
        }
        before->next = prev;
        first->next = cur;
        before = first;                            // the old first node is now the group's tail
    }
    return dummy.next;
}

int main() {
    int ranges[][2] = {{2, 5}, {1, 8}, {4, 4}, {6, 8}};
    for (auto& g : ranges) {
        Node* head = reverseBetween(build(8), g[0], g[1]);
        cout << "reverse [" << g[0] << ", " << g[1] << "] of 1..8: " << show(head) << "\n";
        freeList(head);
    }
    for (int k : {1, 2, 3, 4, 8, 9}) {
        Node* head = reverseKGroup(build(8), k);
        cout << "k = " << k << " on 1..8: " << show(head) << "\n";
        freeList(head);
    }
    return 0;
}

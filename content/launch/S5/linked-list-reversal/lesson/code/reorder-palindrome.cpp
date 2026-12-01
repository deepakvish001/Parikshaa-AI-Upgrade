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
    for (Node* cur = head; cur != nullptr; cur = cur->next) s += to_string(cur->val) + " ";
    return s + "|";
}

void freeList(Node* head) {
    while (head != nullptr) { Node* nxt = head->next; delete head; head = nxt; }
}

Node* reverseList(Node* head) {
    Node* prev = nullptr;
    while (head != nullptr) { Node* next = head->next; head->next = prev; prev = head; head = next; }
    return prev;
}

// The FIRST middle: on 6 nodes it is node 3, so the first half is never shorter.
Node* firstMiddle(Node* head) {
    Node* slow = head;
    Node* fast = head;
    while (fast->next != nullptr && fast->next->next != nullptr) { slow = slow->next; fast = fast->next->next; }
    return slow;
}

// L0 -> Ln -> L1 -> Ln-1 -> ...  Middle, reverse the second half, then weave.
void reorder(Node* head) {
    if (head == nullptr || head->next == nullptr) return;
    Node* mid = firstMiddle(head);
    Node* b = reverseList(mid->next);    // second half, back to front
    mid->next = nullptr;                 // cut
    Node* a = head;
    while (b != nullptr) {               // b is never longer than a
        Node* an = a->next;
        Node* bn = b->next;
        a->next = b;
        b->next = an;
        a = an;
        b = bn;
    }
}

// Palindrome in O(1) extra space: reverse the second half, compare, reverse it back.
bool isPalindrome(Node* head) {
    if (head == nullptr || head->next == nullptr) return true;
    Node* mid = firstMiddle(head);
    Node* back = reverseList(mid->next);
    bool same = true;
    for (Node *p = head, *q = back; q != nullptr; p = p->next, q = q->next)
        if (p->val != q->val) { same = false; break; }
    mid->next = reverseList(back);       // restore: the caller gets its list unchanged
    return same;
}

int main() {
    for (int n : {1, 2, 5, 6}) {
        vector<int> a(n);
        iota(a.begin(), a.end(), 1);
        Node* head = build(a);
        reorder(head);
        cout << "reorder 1.." << n << ": " << show(head) << "\n";
        freeList(head);
    }
    vector<vector<int>> tests = {{1, 2, 3, 2, 1}, {4, 7, 7, 4}, {1, 2, 3, 1}, {5}, {8, 9}};
    for (auto& t : tests) {
        Node* head = build(t);
        bool p = isPalindrome(head);
        cout << show(head) << " palindrome: " << (p ? "yes" : "no") << "\n";   // printed after the check
        freeList(head);
    }
    return 0;
}

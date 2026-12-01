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

// Merge two sorted lists by relinking their nodes. No new nodes.
Node* mergeTwo(Node* a, Node* b) {
    Node dummy{0, nullptr};
    Node* tail = &dummy;
    while (a != nullptr && b != nullptr) {
        if (a->val <= b->val) { tail->next = a; a = a->next; }   // <= keeps equal values in order
        else                  { tail->next = b; b = b->next; }
        tail = tail->next;
    }
    tail->next = (a != nullptr) ? a : b;                          // one list is empty: hang the other
    return dummy.next;
}

// Merge sort on a list: cut at the FIRST middle, sort both halves, merge.
Node* mergeSort(Node* head) {
    if (head == nullptr || head->next == nullptr) return head;
    Node* slow = head;
    Node* fast = head;
    while (fast->next != nullptr && fast->next->next != nullptr) {
        slow = slow->next;
        fast = fast->next->next;
    }
    Node* right = slow->next;
    slow->next = nullptr;                                         // cut into two lists
    return mergeTwo(mergeSort(head), mergeSort(right));
}

int main() {
    Node* m = mergeTwo(build({1, 4, 4, 9}), build({2, 3, 4, 10, 12}));
    cout << "merge: " << show(m) << "\n";
    freeList(m);
    m = mergeTwo(nullptr, build({5, 6}));
    cout << "merge with empty: " << show(m) << "\n";
    freeList(m);

    vector<vector<int>> tests = {{5, 3, 8, 1, 9, 2, 7}, {2, 1}, {4, 4, 1, 4}, {}};
    for (auto& t : tests) {
        Node* s = mergeSort(build(t));
        cout << "sort: " << show(s) << "\n";
        freeList(s);
    }
    // 200000 values from a simple formula, so the run is the same everywhere.
    vector<int> big(200000);
    for (int i = 0; i < 200000; i++) big[i] = (int)((i * 7919LL) % 200003);
    Node* s = mergeSort(build(big));
    bool ok = true;
    long long sum = 0;
    for (Node* c = s; c != nullptr; c = c->next) {
        if (c->next != nullptr && c->val > c->next->val) ok = false;
        sum += c->val;
    }
    cout << "200000 values sorted: " << (ok ? "yes" : "no") << ", first " << s->val << ", sum " << sum << "\n";
    freeList(s);
    return 0;
}

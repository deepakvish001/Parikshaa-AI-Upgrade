#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
    Node* random;  // any node of the same list, or null
};

// Way 1: a hash map from each old node to its copy. O(n) time, O(n) extra space.
Node* copyWithMap(Node* head) {
    unordered_map<Node*, Node*> copyOf;
    for (Node* p = head; p != nullptr; p = p->next) copyOf[p] = new Node{p->val, nullptr, nullptr};
    for (Node* p = head; p != nullptr; p = p->next) {
        copyOf[p]->next = p->next ? copyOf[p->next] : nullptr;
        copyOf[p]->random = p->random ? copyOf[p->random] : nullptr;
    }
    return head ? copyOf[head] : nullptr;
}

// Way 2: weave each copy right after its original. O(n) time, O(1) extra space.
Node* copyByWeaving(Node* head) {
    if (head == nullptr) return nullptr;
    for (Node* p = head; p != nullptr; p = p->next->next)        // A A' B B' C C'
        p->next = new Node{p->val, p->next, nullptr};
    for (Node* p = head; p != nullptr; p = p->next->next)        // copy of random = random's next
        p->next->random = p->random ? p->random->next : nullptr;
    Node* copyHead = head->next;
    for (Node* p = head; p != nullptr; p = p->next) {             // unweave: restore both lists
        Node* c = p->next;
        p->next = c->next;
        c->next = c->next ? c->next->next : nullptr;
    }
    return copyHead;
}

string show(Node* head) {
    string s;
    for (Node* p = head; p != nullptr; p = p->next)
        s += " " + to_string(p->val) + "(r=" + (p->random ? to_string(p->random->val) : "null") + ")";
    return s;
}

// Same shape: same values, and each random points at the same position.
// No shared nodes: no node of the copy is a node of the original.
bool sameShapeNoShare(Node* a, Node* b) {
    unordered_map<Node*, int> ia, ib;
    int i = 0;
    for (Node* p = a; p; p = p->next) ia[p] = i++;
    i = 0;
    for (Node* p = b; p; p = p->next) { if (ia.count(p)) return false; ib[p] = i++; }
    if (ia.size() != ib.size()) return false;
    for (Node *p = a, *q = b; p; p = p->next, q = q->next) {
        if (p->val != q->val) return false;
        int ra = p->random ? ia[p->random] : -1, rb = q->random ? ib[q->random] : -1;
        if (ra != rb) return false;
    }
    return true;
}

void freeList(Node* h) { while (h) { Node* nx = h->next; delete h; h = nx; } }

int main() {
    int vals[] = {7, 13, 11, 10, 1};
    int rnd[] = {-1, 0, 4, 2, 0};  // position of each random, -1 = null
    vector<Node*> v;
    for (int x : vals) v.push_back(new Node{x, nullptr, nullptr});
    for (int i = 0; i < 5; i++) {
        if (i + 1 < 5) v[i]->next = v[i + 1];
        v[i]->random = rnd[i] >= 0 ? v[rnd[i]] : nullptr;
    }
    Node* head = v[0];
    cout << "original:" << show(head) << "\n";
    Node* c1 = copyWithMap(head);
    cout << "map copy:" << show(c1) << " | ok: " << (sameShapeNoShare(head, c1) ? "yes" : "no") << "\n";
    Node* c2 = copyByWeaving(head);
    cout << "weave copy:" << show(c2) << " | ok: " << (sameShapeNoShare(head, c2) ? "yes" : "no") << "\n";
    cout << "original after weaving:" << show(head) << "\n";
    cout << "empty list copy is null: " << (copyByWeaving(nullptr) == nullptr ? "yes" : "no") << "\n";
    freeList(c1); freeList(c2); freeList(head);

    // 100000 nodes with random pointers picked by a fixed number generator.
    int n = 100000;
    vector<Node*> b(n);
    for (int i = 0; i < n; i++) b[i] = new Node{i % 1000, nullptr, nullptr};
    long long x = 12345;
    for (int i = 0; i < n; i++) {
        if (i + 1 < n) b[i]->next = b[i + 1];
        x = (x * 1103515245 + 12345) % 2147483648LL;
        int r = (int)(x % (n + 1)) - 1;  // -1 means null
        b[i]->random = r >= 0 ? b[r] : nullptr;
    }
    Node* bc1 = copyWithMap(b[0]);
    Node* bc2 = copyByWeaving(b[0]);
    cout << "big: " << n << " nodes, map copy ok: " << (sameShapeNoShare(b[0], bc1) ? "yes" : "no")
         << ", weave copy ok: " << (sameShapeNoShare(b[0], bc2) ? "yes" : "no") << "\n";
    freeList(bc1); freeList(bc2); freeList(b[0]);
    return 0;
}

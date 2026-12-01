#include <bits/stdc++.h>
using namespace std;

// A stack on a fixed array. sz is the number of items; the top is a[sz - 1].
struct ArrayStack {
    vector<int> a;
    int sz = 0;
    explicit ArrayStack(int cap) : a(cap) {}
    bool push(int x) {
        if (sz == (int)a.size()) return false;  // full: report it, do not write past the end
        a[sz++] = x;
        return true;
    }
    bool empty() const { return sz == 0; }
    int top() const { return a[sz - 1]; }    // call only when !empty()
    void pop() { sz--; }                     // call only when !empty()
};

// A stack on a growing array: when full, copy into an array twice as big.
struct GrowStack {
    int* a = new int[1];
    int cap = 1, sz = 0, copies = 0;
    void push(int x) {
        if (sz == cap) {
            int* b = new int[2 * cap];
            for (int i = 0; i < sz; i++) b[i] = a[i];
            delete[] a;
            a = b;
            cap *= 2;
            copies++;
        }
        a[sz++] = x;
    }
    ~GrowStack() { delete[] a; }
};

// A stack on a linked list: the top is the head, so push and pop touch only the head.
struct LinkedStack {
    struct Node { int val; Node* next; };
    Node* head = nullptr;
    void push(int x) { head = new Node{x, head}; }
    bool empty() const { return head == nullptr; }
    int top() const { return head->val; }
    void pop() { Node* old = head; head = head->next; delete old; }
    ~LinkedStack() { while (!empty()) pop(); }
};

int main() {
    ArrayStack s(3);
    for (int x : {10, 20, 30, 40}) cout << "array push " << x << ": " << (s.push(x) ? "ok" : "full") << "\n";
    cout << "array pops:";
    while (!s.empty()) { cout << " " << s.top(); s.pop(); }
    cout << "\narray empty now: " << (s.empty() ? "yes" : "no") << "\n";

    LinkedStack l;
    for (int x : {1, 2, 3}) l.push(x);
    cout << "linked pops:";
    while (!l.empty()) { cout << " " << l.top(); l.pop(); }
    cout << "\n";

    GrowStack g;
    for (int i = 0; i < 1000000; i++) g.push(i);
    cout << "grow: 1000000 pushes, capacity " << g.cap << ", " << g.copies << " copies\n";
}

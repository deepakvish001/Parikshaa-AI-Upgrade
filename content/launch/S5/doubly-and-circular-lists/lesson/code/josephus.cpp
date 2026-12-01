#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
};

// Build the circle 1 -> 2 -> ... -> n -> back to 1. Return the LAST node.
// From the last node, last->next is the first, so one pointer gives both ends.
Node* buildCircle(int n) {
    Node* first = new Node{1, nullptr};
    Node* last = first;
    for (int v = 2; v <= n; v++) { last->next = new Node{v, nullptr}; last = last->next; }
    last->next = first;  // close the circle
    return last;
}

// Walk once around. There is no null, so stop when we come back to the start.
string walk(Node* last) {
    string s = "circle:";
    Node* p = last->next;
    do {
        s += " " + to_string(p->val);
        p = p->next;
    } while (p != last->next);
    return s + " (back to " + to_string(p->val) + ")";
}

// Count k people starting from the current one; the k-th leaves. Repeat until one is left.
// prev stays on the node BEFORE the current person, so removal is one link change.
int josephus(int n, int k, vector<int>* order) {
    Node* prev = buildCircle(n);  // the last node: the one before person 1
    while (prev->next != prev) {  // more than one person left
        for (int step = 1; step < k; step++) prev = prev->next;
        Node* out = prev->next;
        prev->next = out->next;   // unlink: the circle closes over the gap
        if (order) order->push_back(out->val);
        delete out;
    }
    int survivor = prev->val;
    delete prev;
    return survivor;
}

// The same answer from the known recurrence, with no list at all.
int formula(int n, int k) {
    int f = 0;                         // with 1 person, index 0 survives
    for (int i = 2; i <= n; i++) f = (f + k) % i;
    return f + 1;
}

int main() {
    Node* last = buildCircle(5);
    cout << walk(last) << "\n";
    cout << "last = " << last->val << ", last.next = " << last->next->val << "\n";
    Node* p = last->next;
    for (int i = 0; i < 5; i++) { Node* nx = p->next; delete p; p = nx; }

    int tests[][2] = {{7, 3}, {5, 2}, {6, 1}, {1, 1}, {10, 4}};
    for (auto& t : tests) {
        vector<int> order;
        int s = josephus(t[0], t[1], &order);
        cout << "n = " << t[0] << ", k = " << t[1] << ": out";
        if (order.empty()) cout << " (none)";
        for (int v : order) cout << " " << v;
        cout << "; survivor " << s << "; formula " << formula(t[0], t[1]) << "\n";
    }
    int big = josephus(100000, 2, nullptr);
    cout << "n = 100000, k = 2: survivor " << big << "; formula " << formula(100000, 2) << "\n";
    int big2 = josephus(20000, 50, nullptr);
    cout << "n = 20000, k = 50: survivor " << big2 << "; formula " << formula(20000, 50) << "\n";
    return 0;
}

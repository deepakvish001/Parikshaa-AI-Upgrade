#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
    Node(int v) : val(v), next(nullptr) {}
};

Node* build(const vector<int>& a) {
    Node dummy(0);
    Node* tail = &dummy;
    for (int v : a) { tail->next = new Node(v); tail = tail->next; }
    return dummy.next;
}

void print(Node* head) {
    for (Node* p = head; p != nullptr; p = p->next) cout << p->val << (p->next ? " -> " : "");
    cout << "\n";
}

// Remove every node that has a strictly bigger value somewhere after it.
// The stack keeps the nodes that are still "leaders", in non-increasing order.
Node* keepLeaders(Node* head, int& removed) {
    vector<Node*> st;
    for (Node* cur = head; cur != nullptr; cur = cur->next) {
        while (!st.empty() && st.back()->val < cur->val) {
            delete st.back();          // safe: we never read this node again
            st.pop_back();
            removed++;
        }
        st.push_back(cur);
    }
    for (int i = 0; i + 1 < (int)st.size(); i++) st[i]->next = st[i + 1];   // relink
    if (st.empty()) return nullptr;
    st.back()->next = nullptr;
    return st[0];
}

void freeList(Node* head) {
    while (head != nullptr) {
        Node* nxt = head->next;        // save next before delete
        delete head;
        head = nxt;
    }
}

int main() {
    vector<vector<int>> tests = {{4, 9, 2, 6, 6, 1}, {1, 2, 3, 4}, {7, 5, 5, 3}};
    for (auto& t : tests) {
        Node* h = build(t);
        int removed = 0;
        h = keepLeaders(h, removed);
        cout << "removed " << removed << ": ";
        print(h);
        freeList(h);
    }
    // 300000 nodes: every node is pushed once and popped at most once.
    vector<int> big(300000);
    unsigned int x = 7;
    for (auto& v : big) { x = x * 1103515245u + 12345u; v = (x >> 16) % 1000000; }
    Node* h = build(big);
    int removed = 0;
    h = keepLeaders(h, removed);
    int kept = 0;
    long long sum = 0;
    for (Node* p = h; p != nullptr; p = p->next) { kept++; sum += p->val; }
    cout << "300000 nodes: kept " << kept << ", removed " << removed << ", sum " << sum << "\n";
    freeList(h);
    return 0;
}

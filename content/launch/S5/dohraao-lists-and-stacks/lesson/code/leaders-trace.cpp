#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
    Node(int v, Node* n) : val(v), next(n) {}
};

int main() {
    // The list 5 -> 2 -> 13 -> 3 -> 8 -> 7, built from the back.
    Node* head = nullptr;
    for (int v : {7, 8, 3, 13, 2, 5}) head = new Node(v, head);

    vector<Node*> st;                          // the stack of leaders
    for (Node* cur = head; cur != nullptr; cur = cur->next) {
        while (!st.empty() && st.back()->val < cur->val) {
            cout << "pop " << st.back()->val << " for " << cur->val << "\n";
            delete st.back();
            st.pop_back();
        }
        st.push_back(cur);
    }
    for (int i = 0; i + 1 < (int)st.size(); i++) st[i]->next = st[i + 1];
    st.back()->next = nullptr;
    head = st[0];

    cout << "kept";
    for (Node* p = head; p != nullptr; p = p->next) cout << " " << p->val;
    cout << "\n";
    while (head != nullptr) { Node* nxt = head->next; delete head; head = nxt; }
    return 0;
}

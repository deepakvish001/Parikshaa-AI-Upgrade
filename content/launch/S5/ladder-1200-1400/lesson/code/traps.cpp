#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
    Node(int v, Node* n) : val(v), next(n) {}
};

long long sumTo(int n) { return n == 0 ? 0 : n + sumTo(n - 1); }   // deep but small frames

void subsets(const vector<int>& a, int i, vector<int>& cur, vector<vector<int>>& saved) {
    if (i == (int)a.size()) { saved.push_back(cur); return; }   // push_back copies the vector
    subsets(a, i + 1, cur, saved);                               // skip a[i]
    cur.push_back(a[i]);
    subsets(a, i + 1, cur, saved);                               // pick a[i]
    cur.pop_back();
}

int main() {
    // Trap 1: check nullptr before every ->next. Ask for node 5 of a 3-node list.
    Node* head = new Node(1, new Node(2, new Node(3, nullptr)));
    Node* p = head;
    for (int step = 1; step < 5 && p != nullptr; step++) p = p->next;
    cout << "node 5: " << (p == nullptr ? "none" : to_string(p->val)) << "\n";
    while (head != nullptr) { Node* nxt = head->next; delete head; head = nxt; }

    // Trap 2: top() on an empty stack is undefined. Check empty() first.
    stack<int> s;
    cout << "empty stack top: " << (s.empty() ? "not read" : to_string(s.top())) << "\n";

    // Trap 3: priority_queue is a MAX-heap by default. A min-heap needs greater<int>.
    priority_queue<int> maxPq;
    priority_queue<int, vector<int>, greater<int>> minPq;
    for (int x : {5, 1, 9}) { maxPq.push(x); minPq.push(x); }
    cout << "max-heap top " << maxPq.top() << ", min-heap top " << minPq.top() << "\n";

    // Trap 4: a saved answer must be a copy, not the list you keep changing.
    vector<int> cur;
    vector<vector<int>> saved;
    subsets({1, 2}, 0, cur, saved);
    cout << "saved " << saved.size() << " subsets:";
    for (auto& v : saved) {
        cout << " [";
        for (int i = 0; i < (int)v.size(); i++) cout << (i ? ", " : "") << v[i];
        cout << "]";
    }
    cout << "\n";

    // Trap 5: deep recursion. 100000 small calls fit in the C++ stack here.
    cout << "sum 1..100000 by recursion: " << sumTo(100000) << "\n";
    return 0;
}

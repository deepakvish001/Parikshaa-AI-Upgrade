#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
    Node(int v) : val(v), next(nullptr) {}
};

vector<Node*> splitIntoBuses(Node* head, int k) {
    // Count the yatris once.
    int n = 0;
    for (Node* p = head; p != nullptr; p = p->next) n++;
    int base = n / k, extra = n % k;  // every bus gets base; the first `extra` buses get one more
    vector<Node*> parts;
    Node* cur = head;
    for (int b = 0; b < k; b++) {
        int size = base + (b < extra ? 1 : 0);
        if (size == 0) {
            parts.push_back(nullptr);  // an empty bus: the chain has run out
            continue;
        }
        parts.push_back(cur);
        for (int step = 0; step < size - 1; step++) {
            cur = cur->next;  // viz: walk
        }
        Node* nxt = cur->next;  // save the rest before cutting
        cur->next = nullptr;  // viz: cut
        cur = nxt;
    }
    return parts;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<Node> pool;
    pool.reserve(n);
    for (int i = 0; i < n; i++) {
        int v;
        cin >> v;
        pool.emplace_back(v);
        if (i > 0) pool[i - 1].next = &pool[i];
    }
    Node* head = n > 0 ? &pool[0] : nullptr;
    string out;
    for (Node* part : splitIntoBuses(head, k)) {
        int c = 0;
        string vals;
        for (Node* p = part; p != nullptr; p = p->next) {
            c++;
            vals += ' ';
            vals += to_string(p->val);
        }
        out += to_string(c) + vals + '\n';
    }
    cout << out;
    return 0;
}

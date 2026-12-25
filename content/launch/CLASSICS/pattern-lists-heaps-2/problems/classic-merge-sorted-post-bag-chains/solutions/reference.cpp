#include <bits/stdc++.h>
using namespace std;

struct Node {
    int pin;
    Node* next;
};

// heads[i] is the first node of chain i, or nullptr. Return the first node of the joined chain.
Node* mergeBags(vector<Node*>& heads) {
    auto later = [](Node* a, Node* b) { return a->pin > b->pin; };
    priority_queue<Node*, vector<Node*>, decltype(later)> heap(later);
    for (Node* head : heads)
        if (head) heap.push(head);
    Node dummy{0, nullptr};
    Node* tail = &dummy;
    while (!heap.empty()) {
        Node* node = heap.top();
        heap.pop();
        tail->next = node;
        tail = node;  // viz: link
        if (node->next) heap.push(node->next);
    }
    return dummy.next;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k;
    cin >> k;
    vector<Node*> heads(k, nullptr);
    for (int i = 0; i < k; i++) {
        int c;
        cin >> c;
        Node** slot = &heads[i];
        while (c--) {
            Node* node = new Node{0, nullptr};
            cin >> node->pin;
            *slot = node;
            slot = &node->next;
        }
    }
    Node* node = mergeBags(heads);
    if (!node) cout << "EMPTY";
    for (; node; node = node->next) cout << node->pin << ' ';
    cout << '\n';
    return 0;
}

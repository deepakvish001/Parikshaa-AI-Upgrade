#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
};

// Build nodes 1..n. If pos >= 0, the last node points back to the node at index pos.
vector<Node*> build(int n, int pos) {
    vector<Node*> nodes;
    for (int v = 1; v <= n; v++) nodes.push_back(new Node{v, nullptr});
    for (int i = 0; i + 1 < n; i++) nodes[i]->next = nodes[i + 1];
    if (pos >= 0) nodes[n - 1]->next = nodes[pos];
    return nodes;
}

// Phase 1: slow moves 1, fast moves 2. Returns the meeting node, or nullptr if fast falls off.
Node* meetingPoint(Node* head, int& steps) {
    Node* slow = head;
    Node* fast = head;
    steps = 0;
    while (fast != nullptr && fast->next != nullptr) {
        slow = slow->next;
        fast = fast->next->next;
        steps++;
        if (slow == fast) return slow;
    }
    return nullptr;
}

// Phase 2: one arrow from head, one from the meeting node, both move 1. They meet at the start.
Node* cycleStart(Node* head, Node* meet) {
    Node* a = head;
    Node* b = meet;
    while (a != b) { a = a->next; b = b->next; }
    return a;
}

// Phase 3: walk once around the cycle from any node on it.
int cycleLength(Node* onCycle) {
    int len = 1;
    for (Node* cur = onCycle->next; cur != onCycle; cur = cur->next) len++;
    return len;
}

void report(const string& name, int n, int pos) {
    vector<Node*> nodes = build(n, pos);
    Node* head = nodes[0];
    int steps;
    Node* meet = meetingPoint(head, steps);
    cout << name << ": ";
    if (meet == nullptr) {
        cout << "no cycle, fast fell off, steps = " << steps << "\n";
    } else {
        Node* start = cycleStart(head, meet);
        cout << "met at " << meet->val << ", steps = " << steps << ", start = "
             << start->val << ", length = " << cycleLength(meet) << "\n";
    }
    // A cyclic list never reaches nullptr, so free it from the vector, not by walking.
    for (Node* p : nodes) delete p;
}

int main() {
    report("1..5, no cycle", 5, -1);
    report("1..7, tail -> 4", 7, 3);
    report("1..6, tail -> 3", 6, 2);
    report("one node -> itself", 1, 0);
    report("1..10, tail -> 1", 10, 0);
    return 0;
}

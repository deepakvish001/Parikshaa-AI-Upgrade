#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
};

// Reverse groups of k nodes counted from the tail. Return the new head.
Node* reverseFromTail(Node* head, int k) {
    int n = 0;
    for (Node* node = head; node != nullptr; node = node->next) {
        n++;  // viz: count
    }
    Node dummy{0, head};
    Node* before = &dummy;
    for (int i = 0; i < n % k; i++) before = before->next;
    for (int group = 0; group < n / k; group++) {
        Node* tail = before->next;
        for (int step = 0; step < k - 1; step++) {
            Node* moved = tail->next;
            tail->next = moved->next;
            moved->next = before->next;
            before->next = moved;  // viz: move
        }
        before = tail;
    }
    return dummy.next;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<Node> nodes(n);
    for (int i = 0; i < n; i++) {
        cin >> nodes[i].val;
        nodes[i].next = i + 1 < n ? &nodes[i + 1] : nullptr;
    }
    for (Node* node = reverseFromTail(&nodes[0], k); node != nullptr; node = node->next) cout << node->val << ' ';
    cout << '\n';
    return 0;
}

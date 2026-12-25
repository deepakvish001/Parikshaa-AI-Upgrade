#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
};

// head is the card with the most significant digit. Return the head of number + 1.
Node* addOne(Node* head) {
    Node* last = nullptr;
    for (Node* node = head; node != nullptr; node = node->next) {
        if (node->val != 9) last = node;  // viz: scan
    }
    if (last == nullptr) {
        head = new Node{0, head};
        last = head;
    }
    last->val++;  // viz: up
    for (Node* node = last->next; node != nullptr; node = node->next) {
        node->val = 0;  // viz: zero
    }
    return head;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    Node* head = nullptr;
    Node* tail = nullptr;
    for (int i = 0; i < n; i++) {
        int digit;
        cin >> digit;
        Node* node = new Node{digit, nullptr};
        if (tail == nullptr) head = node;
        else tail->next = node;
        tail = node;
    }
    for (Node* node = addOne(head); node != nullptr; node = node->next) cout << node->val << ' ';
    cout << '\n';
    return 0;
}

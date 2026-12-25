#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
};

// head is the card with the most significant digit. Return the head of number + 1.
Node* addOne(Node* head) {
    Node* before = nullptr;
    Node* node = head;
    while (node->next != nullptr) {
        before = node;
        node = node->next;
    }
    node->val++;
    if (node->val == 10) {
        node->val = 0;
        if (before != nullptr) before->val = (before->val + 1) % 10;
        else head = new Node{1, head};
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

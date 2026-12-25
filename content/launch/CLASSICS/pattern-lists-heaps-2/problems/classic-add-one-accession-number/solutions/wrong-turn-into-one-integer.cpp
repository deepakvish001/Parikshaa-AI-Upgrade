#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
};

// head is the card with the most significant digit. Return the head of number + 1.
Node* addOne(Node* head) {
    unsigned long long value = 0;
    for (Node* node = head; node != nullptr; node = node->next) value = value * 10 + node->val;
    value++;
    Node* made = nullptr;
    do {
        made = new Node{(int)(value % 10), made};
        value /= 10;
    } while (value > 0);
    return made;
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

#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
};

// Digits most significant first: "7243" -> 7 -> 2 -> 4 -> 3.
Node* fromString(const string& s) {
    Node dummy{0, nullptr};
    Node* tail = &dummy;
    for (char c : s) { tail->next = new Node{c - '0', nullptr}; tail = tail->next; }
    return dummy.next;
}

string digits(Node* head) {
    string s;
    for (Node* cur = head; cur != nullptr; cur = cur->next) s += char('0' + cur->val);
    return s;
}

void freeList(Node* head) {
    while (head != nullptr) { Node* nxt = head->next; delete head; head = nxt; }
}

Node* reverseList(Node* head) {
    Node* prev = nullptr;
    while (head != nullptr) { Node* next = head->next; head->next = prev; prev = head; head = next; }
    return prev;
}

// Reverse both so the ones digits come first, add with a carry, build the answer
// by pushing each new digit at the FRONT (so it comes out most significant first),
// then reverse the inputs back.
Node* addNumbers(Node* a, Node* b) {
    a = reverseList(a);
    b = reverseList(b);
    Node* result = nullptr;
    int carry = 0;
    for (Node *p = a, *q = b; p != nullptr || q != nullptr || carry != 0; ) {
        int sum = carry;
        if (p != nullptr) { sum += p->val; p = p->next; }
        if (q != nullptr) { sum += q->val; q = q->next; }
        result = new Node{sum % 10, result};    // push front
        carry = sum / 10;
    }
    reverseList(a);                             // restore the inputs
    reverseList(b);
    return result;
}

int main() {
    vector<pair<string, string>> tests = {{"7243", "564"}, {"999", "1"}, {"0", "0"}, {"5", "5"},
                                          {"123456789123456789", "987654321987654321"}};
    for (auto& [x, y] : tests) {
        Node* a = fromString(x);
        Node* b = fromString(y);
        Node* c = addNumbers(a, b);
        cout << digits(a) << " + " << digits(b) << " = " << digits(c) << "\n";
        freeList(a); freeList(b); freeList(c);
    }
    return 0;
}

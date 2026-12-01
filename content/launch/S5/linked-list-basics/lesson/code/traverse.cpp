#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
};

void printList(Node* head) {
    for (Node* cur = head; cur != nullptr; cur = cur->next) cout << cur->val << " -> ";
    cout << "null\n";
}

// Every function below is the same loop: start at head, stop at nullptr.
int length(Node* head) {
    int n = 0;
    for (Node* cur = head; cur != nullptr; cur = cur->next) n++;
    return n;
}

long long sum(Node* head) {
    long long s = 0;
    for (Node* cur = head; cur != nullptr; cur = cur->next) s += cur->val;
    return s;
}

// Index (from 0) of the first node holding x, or -1 if there is none.
int indexOf(Node* head, int x) {
    int i = 0;
    for (Node* cur = head; cur != nullptr; cur = cur->next, i++)
        if (cur->val == x) return i;
    return -1;
}

// The node at index k, or nullptr if the list is shorter. O(k) steps, no a[k].
Node* nodeAt(Node* head, int k) {
    Node* cur = head;
    while (cur != nullptr && k > 0) { cur = cur->next; k--; }
    return cur;
}

int main() {
    // Build 4 -> 9 -> 2 -> 9 -> 7 by adding at the end with a tail pointer.
    Node* head = nullptr;
    Node* tail = nullptr;
    for (int v : {4, 9, 2, 9, 7}) {
        Node* n = new Node{v, nullptr};
        if (head == nullptr) head = tail = n;
        else { tail->next = n; tail = n; }
    }
    printList(head);
    cout << "length = " << length(head) << "\n";
    cout << "sum = " << sum(head) << "\n";
    cout << "first 9 at index " << indexOf(head, 9) << "\n";
    cout << "first 5 at index " << indexOf(head, 5) << "\n";
    Node* p = nodeAt(head, 3);
    cout << "value at index 3 = " << p->val << "\n";
    cout << "index 8 is " << (nodeAt(head, 8) == nullptr ? "past the end" : "a node") << "\n";

    while (head != nullptr) { Node* nxt = head->next; delete head; head = nxt; }
    return 0;
}

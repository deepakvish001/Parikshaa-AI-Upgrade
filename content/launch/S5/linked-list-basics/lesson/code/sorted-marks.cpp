#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
};

void show(const string& what, Node* head) {
    cout << what << ": ";
    for (Node* cur = head; cur != nullptr; cur = cur->next) cout << cur->val << " -> ";
    cout << "null\n";
}

// Keep the list sorted: stop prev at the last node with value < v, then link after it.
// The dummy makes "insert at the front" and "insert at the end" the same code.
Node* insertSorted(Node* head, int v) {
    Node dummy{0, head};
    Node* prev = &dummy;
    while (prev->next != nullptr && prev->next->val < v) prev = prev->next;
    prev->next = new Node{v, prev->next};
    return dummy.next;
}

Node* removeAll(Node* head, int x, int& removed) {
    Node dummy{0, head};
    Node* prev = &dummy;
    while (prev->next != nullptr) {
        if (prev->next->val == x) {
            Node* gone = prev->next;
            prev->next = gone->next;
            delete gone;                       // C++: free what we unlink
            removed++;
        } else {
            prev = prev->next;
        }
    }
    return dummy.next;
}

int length(Node* head) {
    int n = 0;
    for (Node* cur = head; cur != nullptr; cur = cur->next) n++;
    return n;
}

int main() {
    Node* head = nullptr;
    for (int m : {50, 20, 70, 20, 40}) head = insertSorted(head, m);
    show("marks in order", head);

    int removed = 0;
    head = removeAll(head, 20, removed);
    show("remove all 20", head);
    cout << "removed " << removed << " nodes, length now " << length(head) << "\n";

    head = insertSorted(head, 10);             // goes to the front
    head = insertSorted(head, 90);             // goes to the end
    head = insertSorted(head, 60);             // goes in the middle
    show("insert 10, 90, 60", head);
    cout << "length = " << length(head) << "\n";

    while (head != nullptr) { Node* nxt = head->next; delete head; head = nxt; }
    cout << "freed, head is " << (head == nullptr ? "null" : "not null") << "\n";
    return 0;
}

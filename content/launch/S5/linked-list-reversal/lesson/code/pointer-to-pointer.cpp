#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
};

Node* build(const vector<int>& a) {
    Node* head = nullptr;
    Node** tail = &head;                 // Node**: "the box where the next node goes"
    for (int v : a) { *tail = new Node{v, nullptr}; tail = &(*tail)->next; }
    return head;
}

string show(Node* head) {
    string s;
    for (Node* cur = head; cur != nullptr; cur = cur->next) s += to_string(cur->val) + " ";
    return s + "|";
}

void freeList(Node* head) {
    while (head != nullptr) { Node* nxt = head->next; delete head; head = nxt; }
}

// Remove every node with value x. pp points at the link we may rewrite:
// first &head, then &node->next. The head is not a special case, and no dummy is needed.
void removeAll(Node** pp, int x) {
    while (*pp != nullptr) {
        if ((*pp)->val == x) {
            Node* gone = *pp;
            *pp = gone->next;            // rewrite the link that pointed at it
            delete gone;
        } else {
            pp = &(*pp)->next;           // move to the next link
        }
    }
}

// Insert v into a sorted list, again by walking the links.
void insertSorted(Node** pp, int v) {
    while (*pp != nullptr && (*pp)->val < v) pp = &(*pp)->next;
    *pp = new Node{v, *pp};
}

Node* reverseList(Node* head) {
    Node* prev = nullptr;
    while (head != nullptr) { Node* next = head->next; head->next = prev; prev = head; head = next; }
    return prev;
}

int main() {
    Node* head = build({3, 1, 3, 3, 2, 3});
    removeAll(&head, 3);
    cout << "remove 3s: " << show(head) << "\n";
    freeList(head);

    head = build({7, 7, 7});
    removeAll(&head, 7);
    cout << "remove 7s: " << show(head) << "\n";

    head = build({1, 4, 9});
    for (int v : {0, 5, 10, 4}) insertSorted(&head, v);
    cout << "insert 0 5 10 4: " << show(head) << "\n";
    freeList(head);

    // A list of 1000000 nodes: the loop reverses it with O(1) stack.
    vector<int> big(1000000);
    iota(big.begin(), big.end(), 1);
    head = reverseList(build(big));
    Node* last = head;
    while (last->next != nullptr) last = last->next;
    cout << "1000000 nodes reversed by the loop: head " << head->val << ", tail " << last->val << "\n";
    freeList(head);
    return 0;
}

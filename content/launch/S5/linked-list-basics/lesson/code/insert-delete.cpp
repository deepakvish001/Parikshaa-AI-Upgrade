#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
};

// The list keeps two arrows: the first node and the last node.
struct List {
    Node* head = nullptr;
    Node* tail = nullptr;
};

void show(const string& what, const List& L) {
    cout << what << ": ";
    for (Node* cur = L.head; cur != nullptr; cur = cur->next) cout << cur->val << " -> ";
    cout << "null";
    if (L.tail != nullptr) cout << "  (tail " << L.tail->val << ")";
    cout << "\n";
}

// O(1): the new node points to the old head, then head moves.
void pushFront(List& L, int v) {
    Node* n = new Node{v, L.head};
    L.head = n;
    if (L.tail == nullptr) L.tail = n;          // the list was empty
}

// O(1) because we keep tail. Without tail we would walk the whole list.
void pushBack(List& L, int v) {
    Node* n = new Node{v, nullptr};
    if (L.tail == nullptr) { L.head = L.tail = n; return; }
    L.tail->next = n;
    L.tail = n;
}

// O(1): p is a node we already hold.
void insertAfter(List& L, Node* p, int v) {
    Node* n = new Node{v, p->next};             // link the new node first
    p->next = n;                                // then point p to it
    if (p == L.tail) L.tail = n;
}

// Delete the first node with value x. Note the special case for the head.
bool deleteValue(List& L, int x) {
    if (L.head == nullptr) return false;
    if (L.head->val == x) {
        Node* gone = L.head;
        L.head = gone->next;
        if (L.head == nullptr) L.tail = nullptr;
        delete gone;
        return true;
    }
    Node* prev = L.head;
    while (prev->next != nullptr && prev->next->val != x) prev = prev->next;
    if (prev->next == nullptr) return false;    // x is not in the list
    Node* gone = prev->next;
    prev->next = gone->next;                    // jump over the node
    if (gone == L.tail) L.tail = prev;
    delete gone;
    return true;
}

// Delete the node at index pos (from 0). The same head special case again.
bool deleteAt(List& L, int pos) {
    if (L.head == nullptr || pos < 0) return false;
    if (pos == 0) {
        Node* gone = L.head;
        L.head = gone->next;
        if (L.head == nullptr) L.tail = nullptr;
        delete gone;
        return true;
    }
    Node* prev = L.head;
    for (int i = 0; i < pos - 1 && prev != nullptr; i++) prev = prev->next;
    if (prev == nullptr || prev->next == nullptr) return false;
    Node* gone = prev->next;
    prev->next = gone->next;
    if (gone == L.tail) L.tail = prev;
    delete gone;
    return true;
}

int main() {
    List L;
    pushFront(L, 20);
    pushFront(L, 10);
    show("push front 20, 10", L);
    pushBack(L, 40);
    show("push back 40", L);
    insertAfter(L, L.head->next, 30);
    show("insert 30 after 20", L);
    deleteValue(L, 10);
    show("delete value 10", L);
    deleteValue(L, 40);
    show("delete value 40", L);
    cout << "delete value 99: " << (deleteValue(L, 99) ? "done" : "not found") << "\n";
    deleteAt(L, 1);
    show("delete index 1", L);
    deleteAt(L, 0);
    show("delete index 0", L);

    while (L.head != nullptr) { Node* nxt = L.head->next; delete L.head; L.head = nxt; }
    return 0;
}

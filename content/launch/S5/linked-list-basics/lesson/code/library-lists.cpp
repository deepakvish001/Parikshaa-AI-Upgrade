#include <bits/stdc++.h>
using namespace std;

template <class L>
void show(const string& name, const L& xs) {
    cout << name << ":";
    for (int x : xs) cout << " " << x;
    cout << "\n";
}

int main() {
    // std::list: a doubly linked list with push_front, push_back and O(1) insert at an iterator.
    list<int> a = {10, 20, 30};
    a.push_front(5);
    a.push_back(40);
    a.insert(next(a.begin(), 2), 15);          // walking to the spot is O(k)
    show("a", a);
    a.remove(20);                              // removes every node equal to 20
    show("a without 20", a);
    cout << "a has " << a.size() << " values\n";

    // std::forward_list: a singly linked list. It inserts and erases *after* a position.
    forward_list<int> f = {1, 2, 3};
    f.push_front(0);
    f.insert_after(f.begin(), 9);              // after the first node
    show("f", f);
    f.erase_after(f.begin());                  // the node after the first
    show("f after erase", f);
    f.remove(1);                               // by value
    show("f without 1", f);
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

// The line lives in a ring of cap slots: the physical front is slot head, and sz people follow it.
// rev = true means "about turn" was called an odd number of times: the logical front is the physical back.
int cap_ = 1;
vector<int> a;
int head = 0, sz = 0;
bool rev = false;

void putAtPhysicalFront(int x) {
    head = (head - 1 + cap_) % cap_;
    a[head] = x;
}

void putAtPhysicalBack(int x) { a[(head + sz) % cap_] = x; }

void joinFront(int x) {
    if (rev) putAtPhysicalBack(x);
    else putAtPhysicalFront(x);
    sz++;  // viz: join
}

void joinBack(int x) {
    if (rev) putAtPhysicalFront(x);
    else putAtPhysicalBack(x);
    sz++;  // viz: join
}

int takePhysicalFront() {
    int x = a[head];
    head = (head + 1) % cap_;
    sz--;
    return x;
}

int takePhysicalBack() {
    int x = a[(head + sz - 1) % cap_];
    sz--;
    return x;
}

int leaveFront() {
    // Remove the person at the logical front and return them, or -1 if the line is empty.
    if (sz == 0) return -1;
    int x = rev ? takePhysicalBack() : takePhysicalFront();
    return x;  // viz: leave
}

int leaveBack() {
    if (sz == 0) return -1;
    int x = rev ? takePhysicalFront() : takePhysicalBack();
    return x;  // viz: leave
}

void aboutTurn() {
    // O(1): nobody moves, we only swap which end we call the front.
    rev = !rev;  // viz: turn
}

int personAt(long long i) {
    // The i-th person from the logical front, or -1 if the line is shorter than i.
    if (i > sz) return -1;
    int off = rev ? (int)(sz - i) : (int)(i - 1);
    int slot = (head + off) % cap_;
    return a[slot];  // viz: ask
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    cap_ = q;
    a.assign(cap_, 0);
    string out;
    while (q--) {
        string op;
        cin >> op;
        if (op == "F" || op == "B") {
            int x;
            cin >> x;
            if (op == "F") joinFront(x);
            else joinBack(x);
        } else if (op == "f" || op == "b") {
            int x = (op == "f" ? leaveFront() : leaveBack());
            out += (x == -1 ? string("EMPTY") : to_string(x));
            out += '\n';
        } else if (op == "R") {
            aboutTurn();
        } else {
            long long i;
            cin >> i;
            int x = personAt(i);
            out += (x == -1 ? string("NONE") : to_string(x));
            out += '\n';
        }
    }
    cout << out;
    return 0;
}

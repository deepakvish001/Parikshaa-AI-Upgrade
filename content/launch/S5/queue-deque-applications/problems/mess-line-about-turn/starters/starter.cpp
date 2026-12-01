#include <bits/stdc++.h>
using namespace std;

// Suggested state: a ring a of cap_ slots (cap_ = q is enough), the physical front slot head, sz people,
// and rev = true when the line has turned round an odd number of times.
int cap_ = 1;
vector<int> a;
int head = 0, sz = 0;
bool rev = false;

// Student x joins at the end the counter is serving now.
void joinFront(int x) {
    // TODO: your code here
}

// Student x joins at the far end of the line.
void joinBack(int x) {
    // TODO: your code here
}

// The student at the front is served and leaves: return them, or -1 if the line is empty.
int leaveFront() {
    // TODO: your code here
    return -1;
}

// The student at the far end leaves: return them, or -1 if the line is empty.
int leaveBack() {
    // TODO: your code here
    return -1;
}

// The counter moves to the other end of the line: the front becomes the back. Must be O(1).
void aboutTurn() {
    // TODO: your code here
}

// Return the i-th student from the front, or -1 if fewer than i are in the line.
int personAt(long long i) {
    // TODO: your code here
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}

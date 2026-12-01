#include <bits/stdc++.h>
using namespace std;

// Suggested state: an array train with room on both sides, the coaches in train[head..tail-1],
// and at[x] = the index of coach x, or -1 when it is not attached.
vector<int> train;
int head = 0, tail = 0;
vector<int> at;

// Attach coach x next to the engine.
void attachFront(int x) {
    // TODO: your code here
}

// Attach coach x at the back of the train.
void attachBack(int x) {
    // TODO: your code here
}

// Remove the coach next to the engine and return its number, or -1 if the train is empty.
int detachFront() {
    // TODO: your code here
    return -1;
}

// Remove the last coach and return its number, or -1 if the train is empty.
int detachBack() {
    // TODO: your code here
    return -1;
}

// Return the position of coach x counted from the engine (1 = next to the engine), or -1 if it is not attached.
int positionOf(int x) {
    // TODO: your code here
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}

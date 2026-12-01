#include <bits/stdc++.h>
using namespace std;

// Keep the pile as a stack, plus a stack of changes that can still be undone.
// Every function must be O(1): do not scan the pile.

// Put a parcel of weight w on top, and remember the change.
void pushParcel(int w) {
    // TODO: your code here
}

// Take the top parcel off, and remember the change. On an empty pile do nothing.
void popParcel() {
    // TODO: your code here
}

// Cancel the newest change not undone yet. Return "push" or "pop" (what was undone), or "" if none.
string undoLast() {
    // TODO: your code here
    return "";
}

// Return the lightest weight in the pile, or -1 if the pile is empty.
int lightest() {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

// The ring: slots (size cap_), front_ = slot of the oldest item, cnt = items stored. 0 marks a free slot.
vector<int> slots;
int cap_ = 0, front_ = 0, cnt = 0;
long long copies = 0;  // items copied by all the growths so far

// Make a ring twice as big and copy the items in queue order into slots 0..cnt-1; front_ becomes 0.
void grow() {
    // TODO: your code here
}

// Add x at the rear. If the ring is full, grow it first.
void pushItem(int x) {
    // TODO: your code here
}

// Remove the oldest item, free its slot and return it, or return -1 if the ring is empty.
int popItem() {
    // TODO: your code here
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}

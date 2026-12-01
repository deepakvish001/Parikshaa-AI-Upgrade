#include <bits/stdc++.h>
using namespace std;

// Suggested state: a queue made of two stacks.
// in-stack: inV and inG (gcd of everything on it); out-stack: outV and outG (outG[i] = gcd of outV[0..i]).
vector<long long> inV, outV, outG;
long long inG = 0;

// A batch of x rotis joins the back of the line.
void pushBatch(long long x) {
    // TODO: your code here
}

// Remove the oldest batch and return its size, or -1 if the line is empty.
long long popBatch() {
    // TODO: your code here
    return -1;
}

// Return the gcd of all batches in the line, or 0 if the line is empty.
long long lineGcd() {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}

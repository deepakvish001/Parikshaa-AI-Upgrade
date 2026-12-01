#include <bits/stdc++.h>
using namespace std;

// A queue made of two stacks. New batches go on the in-stack; the oldest batch is on top of the out-stack.
// inG = gcd of everything on the in-stack (0 when it is empty).
// outG[i] = gcd of outV[0..i], the out-stack from its bottom up to position i.
vector<long long> inV, outV, outG;
long long inG = 0;

long long gcdOf(long long a, long long b) {
    while (b != 0) {
        long long r = a % b;
        a = b;
        b = r;
    }
    return a;
}

void pushBatch(long long x) {
    inV.push_back(x);
    inG = gcdOf(inG, x);  // viz: push
}

long long popBatch() {
    // Return the oldest batch and remove it, or -1 if the line is empty.
    if (outV.empty()) {
        // Move everything only when the out-stack is empty; the oldest batch lands on top.
        while (!inV.empty()) {
            long long x = inV.back();
            inV.pop_back();
            long long g = gcdOf(outG.empty() ? 0 : outG.back(), x);
            outV.push_back(x);
            outG.push_back(g);  // viz: move
        }
        inG = 0;
    }
    if (outV.empty()) return -1;
    outG.pop_back();
    long long x = outV.back();
    outV.pop_back();  // viz: pop
    return x;
}

long long lineGcd() {
    // gcd of the whole line = gcd(gcd of the in-stack, gcd of the out-stack); an empty line gives 0.
    long long g = gcdOf(inG, outG.empty() ? 0 : outG.back());  // viz: ask
    return g;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        string op;
        cin >> op;
        if (op == "+") {
            long long x;
            cin >> x;
            pushBatch(x);
        } else if (op == "-") {
            long long x = popBatch();
            out += (x == -1 ? string("EMPTY") : to_string(x));
            out += '\n';
        } else {
            out += to_string(lineGcd());
            out += '\n';
        }
    }
    cout << out;
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

struct Belt {
    vector<int> weights;
    size_t at = 0;
    bool more() const { return at < weights.size(); }
    int take() { return weights[at++]; }
};

struct PeekingBelt {
    PeekingBelt(Belt& belt) {}
    int peek() { return 0; }
    int next() { return 0; }
    bool hasNext() { return false; }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}

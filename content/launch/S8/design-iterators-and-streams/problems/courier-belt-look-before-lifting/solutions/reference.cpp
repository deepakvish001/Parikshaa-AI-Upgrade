#include <bits/stdc++.h>
using namespace std;

struct Belt {
    vector<int> weights;
    size_t at = 0;
    bool more() const { return at < weights.size(); }
    int take() { return weights[at++]; }
};

struct PeekingBelt {
    Belt& belt;
    int held = -1;
    PeekingBelt(Belt& b) : belt(b) {}
    int peek() {
        if (held == -1 && belt.more()) held = belt.take();
        return held;  // viz: look
    }
    int next() {
        int weight = peek();
        held = -1;  // viz: give
        return weight;
    }
    bool hasNext() { return held != -1 || belt.more(); }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    Belt belt;
    belt.weights.resize(n);
    for (int& w : belt.weights) cin >> w;
    PeekingBelt scanner(belt);
    while (q--) {
        string op;
        cin >> op;
        if (op == "peek") cout << scanner.peek() << '\n';
        else if (op == "next") cout << scanner.next() << '\n';
        else cout << (scanner.hasNext() ? 1 : 0) << '\n';
    }
    return 0;
}

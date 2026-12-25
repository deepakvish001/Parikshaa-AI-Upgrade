#include <bits/stdc++.h>
using namespace std;

struct Walker {
    int f;
    vector<int> order;

    static int low(int x) { return x & -x; }

    // every pattern over the levers in free, from a to b (different parity)
    void full(int a, int b, int free) {
        int d = low(a ^ b), rest = free ^ d;
        if (rest == 0) {
            order.push_back(a);
            order.push_back(b);  // viz: pair
            return;
        }
        int c = a ^ low(rest);
        full(a, c, rest);
        full(c ^ d, b, rest);
    }

    // the same without f; a and b have the other parity than f
    void skip(int a, int b, int free) {
        int d = low(a ^ b), rest = free ^ d;
        int one = low(rest), two = low(rest ^ one);
        if (two == 0) {
            order.push_back(a);
            order.push_back(a ^ b ^ f);
            order.push_back(b);  // viz: three
            return;
        }
        if (((a ^ f) & d) == 0) {
            int c = a ^ one ^ two;
            skip(a, c, rest);
            full(c ^ d, b, rest);
        } else {
            int c = a ^ one;
            if (c == (b ^ d)) c = a ^ two;
            full(a, c, rest);
            skip(c ^ d, b, rest);
        }
    }
};

// Return the patterns in order, or an empty vector if there is no such test.
vector<int> leverWalk(int n, int a, int b, int f) {
    int odd = __builtin_popcount(f) % 2;
    if (__builtin_popcount(a) % 2 == odd || __builtin_popcount(b) % 2 == odd) return {};
    Walker w;
    w.f = f;
    w.skip(a, b, (1 << n) - 1);
    return w.order;
}

int main() {
    int n, a, b, f;
    cin >> n >> a >> b >> f;
    auto order = leverWalk(n, a, b, f);
    if (order.empty()) order.push_back(-1);
    string text;
    for (int x : order) text += to_string(x) + " ";
    text.back() = '\n';
    cout << text;
    return 0;
}

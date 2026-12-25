#include <bits/stdc++.h>
using namespace std;

static int stepUp(int v) {
    int low = v & -v;
    int carried = v + low;
    return carried | (((carried ^ v) >> 2) / low);
}

// Return {next larger, next smaller} with as many ones as x inside 30 bits, -1 when there is none.
pair<int, int> lampNeighbours(int x) {
    const int full = (1 << 30) - 1;
    int larger = stepUp(x);
    if (larger > full) larger = -1;
    int smaller = -1;
    if (x != full) {
        int other = stepUp(full ^ x);
        if (other <= full) smaller = full ^ other;
    }
    return {larger, smaller};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        int x;
        cin >> x;
        auto [larger, smaller] = lampNeighbours(x);
        out += to_string(larger) + " " + to_string(smaller) + "\n";  // viz: ask
    }
    cout << out;
    return 0;
}

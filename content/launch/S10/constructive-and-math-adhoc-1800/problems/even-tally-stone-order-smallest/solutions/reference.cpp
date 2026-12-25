#include <bits/stdc++.h>
using namespace std;

static bool possible(int odd, int even, int parity, int want) {
    int fromOdd = (odd + parity) / 2;
    int low = fromOdd + (parity == 1 || odd > 0 ? 0 : even);
    int high = fromOdd + (parity == 0 || odd > 0 ? even : 0);
    return low <= want && want <= high;
}

// Return the order, or an empty vector when impossible.
vector<int> stoneOrder(int n, int q) {
    int odd = (n + 1) / 2, even = n / 2;
    if (!possible(odd, even, 0, q)) return {};
    int nextOdd = 1, nextEven = 2, parity = 0;
    vector<int> order;
    for (int step = 0; step < n; step++) {
        int flip = odd > 0 && !(even > 0 && nextEven < nextOdd) ? 1 : 0;
        int after = parity ^ flip;
        if (!possible(odd - flip, even - 1 + flip, after, q - (after == 0))) {
            flip ^= 1;
            after = parity ^ flip;
        }
        if (flip) {
            order.push_back(nextOdd);
            nextOdd += 2;
            odd--;
        } else {
            order.push_back(nextEven);
            nextEven += 2;
            even--;
        }
        parity = after;
        q -= parity == 0;  // viz: put
    }
    return order;
}

int main() {
    int n, q;
    cin >> n >> q;
    vector<int> order = stoneOrder(n, q);
    if (order.empty()) cout << -1;
    for (int x : order) cout << x << ' ';
    cout << '\n';
    return 0;
}

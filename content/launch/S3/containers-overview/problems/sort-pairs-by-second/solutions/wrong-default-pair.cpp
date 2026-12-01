#include <bits/stdc++.h>
using namespace std;

// Bug: stores the pairs as (a, b), in input order, and calls the default sort.
// pair compares .first first, so this sorts by the order number a, not by the day b.
int main() {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    vector<pair<int, int>> orders(n);
    for (auto& [a, b] : orders)
        if (scanf("%d %d", &a, &b) != 2) return 0;
    sort(orders.begin(), orders.end());
    string out;
    for (const auto& [a, b] : orders) out += to_string(a) + ' ' + to_string(b) + '\n';
    fwrite(out.data(), 1, out.size(), stdout);
    return 0;
}

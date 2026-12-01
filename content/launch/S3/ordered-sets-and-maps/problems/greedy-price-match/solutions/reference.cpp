#include <bits/stdc++.h>
using namespace std;

// multiset<int> keeps every card, copies included, in sorted order. upper_bound(b) is the
// first card > b, so the card just before it is the most valuable card <= b. erase(it)
// removes exactly that 1 card; erase(value) would remove every copy of the value.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    multiset<int> cards;
    for (int i = 0; i < n; i++) {
        int v;
        cin >> v;
        cards.insert(v);
    }
    string out;
    for (int j = 0; j < m; j++) {
        int b;
        cin >> b;
        auto it = cards.upper_bound(b);
        if (it == cards.begin()) {
            out += "-1\n";                                                     // viz: none
        } else {
            --it;
            out += to_string(*it) + '\n';                                      // viz: take
            cards.erase(it);
        }
    }
    cout << out;
    return 0;
}

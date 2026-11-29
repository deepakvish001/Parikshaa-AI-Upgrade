#include <bits/stdc++.h>
using namespace std;

// Bug: finds the right card but removes it with cards.erase(*it). On a multiset, erase(value)
// removes EVERY card with that value, so the other copies vanish from the counter.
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
            out += "-1\n";
        } else {
            --it;
            int v = *it;
            out += to_string(v) + '\n';
            cards.erase(v);
        }
    }
    cout << out;
    return 0;
}

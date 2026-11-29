#include <bits/stdc++.h>
using namespace std;

// Bug: uses lower_bound(b) as if it were "the largest card <= b". lower_bound(b) is the first
// card >= b, so unless a card costs exactly b, the customer gets a card above the budget.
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
        auto it = cards.lower_bound(b);
        if (it == cards.end()) {
            out += "-1\n";
        } else {
            out += to_string(*it) + '\n';
            cards.erase(it);
        }
    }
    cout << out;
    return 0;
}

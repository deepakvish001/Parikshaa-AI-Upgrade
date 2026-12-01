#include <bits/stdc++.h>
using namespace std;

// Counting: count[name]++ is right here, because a new name SHOULD start at 0.
// Choosing: unordered_map lists its keys in no fixed order, so the tie rule (smaller name)
// is written into the comparison. Then the walk order cannot change the winner.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    unordered_map<string, int> count;
    count.reserve(2 * n);
    for (int i = 1; i <= n; i++) {
        string name;
        cin >> name;
        count[name]++;                                                         // viz: vote
    }
    string best;
    int best_c = 0;
    for (const auto& [name, c] : count) {
        if (c > best_c || (c == best_c && name < best)) {
            best = name; best_c = c;                                           // viz: lead
        }
    }
    cout << best << ' ' << best_c << '\n';
    return 0;
}

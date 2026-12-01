#include <bits/stdc++.h>
using namespace std;

// Bug: "the map walks the names in some order, keep the first one with the most votes".
// unordered_map has no defined order, so on a tie the winner is whichever name the hash
// table happens to list first, which is often not the smallest name.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    unordered_map<string, int> count;
    for (int i = 0; i < n; i++) {
        string name;
        cin >> name;
        count[name]++;
    }
    string best;
    int bestC = 0;
    for (const auto& [name, c] : count)
        if (c > bestC) {
            best = name;
            bestC = c;
        }
    cout << best << ' ' << bestC << '\n';
    return 0;
}

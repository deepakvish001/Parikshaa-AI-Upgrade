#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int &v : a) cin >> v;
    unordered_set<int> have(a.begin(), a.end());
    int best = 0;
    // Mistake: loops over the list, not the set. A run start that appears k times
    // walks its whole run k times.
    for (int x : a) {
        if (!have.count(x - 1)) {
            int y = x;
            while (have.count(y + 1)) y++;
            best = max(best, y - x + 1);
        }
    }
    cout << best << "\n";
    return 0;
}

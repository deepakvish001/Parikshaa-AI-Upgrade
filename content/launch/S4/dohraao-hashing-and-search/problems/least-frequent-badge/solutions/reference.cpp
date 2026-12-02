#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> badges(n);
    for (int i = 0; i < n; i++) cin >> badges[i];
    // Badges go up to 10^9, too big for an array index, so a hash map maps badge -> times seen.
    unordered_map<int, int> seen;
    seen.reserve(2 * n);
    for (int i = 0; i < n; i++) {
        int b = badges[i];
        seen[b]++;  // viz: count
    }
    // Every count is at most n, so n + 1 is larger than any real count.
    int best = 0, bestCount = n + 1;
    for (auto& [b, c] : seen) {
        // Fewer times wins; on equal times the smaller badge wins.
        if (c < bestCount || (c == bestCount && b < best)) {
            best = b;
            bestCount = c;  // viz: better
        }
    }
    cout << best << " " << bestCount << "\n";
    return 0;
}

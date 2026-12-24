#include <bits/stdc++.h>
using namespace std;

// Return the length of the longest stretch with at most k repeats.
int longestCalm(const vector<int>& apps, int k) {
    unordered_map<int, int> seen;
    seen.reserve(2 * apps.size());
    int repeats = 0, left = 0, best = 0;
    for (int right = 0; right < (int)apps.size(); right++) {
        int before = seen[apps[right]];
        if (before == 1) repeats++;
        seen[apps[right]] = before + 1;  // viz: take
        while (repeats > k) {
            int old = apps[left];
            seen[old]--;
            if (seen[old] == 1) repeats--;
            left++;  // viz: drop
        }
        best = std::max(best, right - left + 1);
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> apps(n);
    for (int& x : apps) cin >> x;
    cout << longestCalm(apps, k) << '\n';
    return 0;
}

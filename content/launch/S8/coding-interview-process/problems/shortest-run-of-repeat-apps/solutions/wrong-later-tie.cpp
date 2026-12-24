#include <bits/stdc++.h>
using namespace std;

// Return {start, length}, or {0, 0}.
pair<int, int> noisyStretch(const vector<int>& apps, int k) {
    vector<int> seen(100001, 0);
    int noisy = 0, left = 0, start = 0, length = 0;
    for (int right = 0; right < (int)apps.size(); right++) {
        int app = apps[right];
        seen[app]++;  // viz: add
        if (seen[app] == 2) noisy++;
        while (noisy >= k) {
            if (length == 0 || right - left + 1 <= length) {
                start = left + 1;
                length = right - left + 1;
            }
            int gone = apps[left];  // viz: cut
            if (seen[gone] == 2) noisy--;
            seen[gone]--;
            left++;
        }
    }
    return {start, length};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> apps(n);
    for (int& a : apps) cin >> a;
    auto [start, length] = noisyStretch(apps, k);
    cout << start << ' ' << length << '\n';
    return 0;
}

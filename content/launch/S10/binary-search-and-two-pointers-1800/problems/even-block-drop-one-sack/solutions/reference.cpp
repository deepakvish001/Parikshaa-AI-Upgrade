#include <bits/stdc++.h>
using namespace std;

// w holds n weights. Return {length, start}, start counted from 1.
pair<int, int> longestEven(int n, int d, const vector<int>& w) {
    multiset<int> all;
    int left = 0, best = 0, start = 0;
    for (int right = 0; right < n; right++) {
        all.insert(w[right]);  // viz: add
        while (right - left >= 2) {
            int mn1 = *all.begin(), mn2 = *next(all.begin());
            int mx1 = *all.rbegin(), mx2 = *next(all.rbegin());
            if (mx2 - mn1 <= d || mx1 - mn2 <= d) break;
            all.erase(all.find(w[left]));
            left++;
        }
        if (right - left + 1 > best) {
            best = right - left + 1;
            start = left + 1;
        }
    }
    return {best, start};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    cin >> n >> d;
    vector<int> w(n);
    for (int& x : w) cin >> x;
    auto [length, start] = longestEven(n, d, w);
    cout << length << ' ' << start << '\n';
    return 0;
}

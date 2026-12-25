#include <bits/stdc++.h>
using namespace std;

// w holds n weights. Return {length, start}, start counted from 1.
pair<int, int> longestEven(int n, int d, const vector<int>& w) {
    int longest = 0, from = 0;
    for (int i = 0; i < n; i++) {
        int a1 = INT_MIN, a2 = INT_MIN, b1 = INT_MAX, b2 = INT_MAX;
        for (int j = i; j < n; j++) {
            int x = w[j];
            if (x >= a1) { a2 = a1; a1 = x; } else if (x > a2) a2 = x;
            if (x <= b1) { b2 = b1; b1 = x; } else if (x < b2) b2 = x;
            if (j - i >= 2 && a2 - b1 > d && a1 - b2 > d) break;
            if (j - i + 1 > longest) {
                longest = j - i + 1;
                from = i + 1;
            }
        }
    }
    return {longest, from};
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

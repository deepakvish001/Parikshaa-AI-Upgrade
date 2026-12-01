#include <bits/stdc++.h>
using namespace std;

// Sorts s[lo..hi) ascending and returns the number of pairs i < j in [lo, hi) with s[i] < s[j].
// The count can pass 2^31 (up to about 2.4 * 10^9), so it is long long. Depth is about log2(n).
long long countPairs(vector<int>& s, vector<int>& tmp, int lo, int hi) {
    if (hi - lo <= 1) return 0;
    int mid = (lo + hi) / 2;
    long long total = countPairs(s, tmp, lo, mid) + countPairs(s, tmp, mid, hi);
    int i = lo, j = mid, k = lo;
    while (i < mid && j < hi) {
        if (s[i] < s[j]) {
            tmp[k++] = s[i++];
        } else {
            // s[j] <= s[i]: the left scores already placed, s[lo..i-1], are all below s[j].
            total += i - lo;  // viz: count
            tmp[k++] = s[j++];
        }
    }
    while (i < mid) tmp[k++] = s[i++];
    while (j < hi) {
        // Every left score was placed, so every one of them is below s[j].
        total += mid - lo;  // viz: rest
        tmp[k++] = s[j++];
    }
    for (k = lo; k < hi; k++) s[k] = tmp[k];
    return total;
}

long long higherPairs(vector<pair<int, int>> marks) {
    // Sort by maths; equal maths go science HIGH to LOW, so they are never counted.
    sort(marks.begin(), marks.end(), [](const pair<int, int>& a, const pair<int, int>& b) {
        if (a.first != b.first) return a.first < b.first;
        return a.second > b.second;
    });
    vector<int> s(marks.size()), tmp(marks.size());
    for (size_t i = 0; i < marks.size(); i++) s[i] = marks[i].second;
    return countPairs(s, tmp, 0, (int)s.size());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<int, int>> marks(n);
    for (auto& p : marks) cin >> p.first >> p.second;
    cout << higherPairs(marks) << '\n';
    return 0;
}

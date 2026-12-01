#include <bits/stdc++.h>
using namespace std;

int fewestPhotoDays(vector<pair<long long, long long>> stays) {
    // Sort by the last day; on the same last day, the later first day (shorter stay) first.
    sort(stays.begin(), stays.end(), [](const pair<long long, long long>& x, const pair<long long, long long>& y) {
        if (x.second != y.second) return x.second < y.second;
        return x.first > y.first;
    });
    long long p1 = -1, p2 = -1;  // the two latest photo days chosen so far, p1 < p2
    int days = 0;
    for (auto& s : stays) {
        long long a = s.first, b = s.second;
        if (a <= p1) {
            int have = 2;  // viz: skip
            (void)have;
        } else if (a <= p2) {
            // Only p2 is inside: add the last day b.
            p1 = p2;
            p2 = b;
            days += 1;  // viz: one
        } else {
            // No photo day inside: add the last two days b - 1 and b.
            p1 = b - 1;
            p2 = b;
            days += 2;  // viz: two
        }
    }
    return days;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<long long, long long>> stays(n);
    for (auto& s : stays) cin >> s.first >> s.second;
    cout << fewestPhotoDays(stays) << "\n";
    return 0;
}

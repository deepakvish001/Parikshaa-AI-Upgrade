#include <bits/stdc++.h>
using namespace std;

// Tempting: puts the marks in a std::set to get them sorted in 1 line. A set keeps each mark
// once, so 2 lamps on the same mark become 1 lamp, and the answer 0 is never found.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long L;
    cin >> n >> L;
    set<long long> marks;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        marks.insert(x);
    }
    vector<long long> p(marks.begin(), marks.end());
    int m = p.size();
    long long ans = L;
    for (int i = 1; i < m; i++) ans = min(ans, p[i] - p[i - 1]);
    ans = min(ans, L - p[m - 1] + p[0]);
    cout << ans << '\n';
    return 0;
}

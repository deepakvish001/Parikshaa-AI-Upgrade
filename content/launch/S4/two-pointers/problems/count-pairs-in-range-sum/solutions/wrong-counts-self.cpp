#include <bits/stdc++.h>
using namespace std;

// Bug: the loop runs while l <= r and adds r - l + 1, so it also counts the "pair" (l, l): one plot
// bought twice. Every plot with L <= 2 * a[i] <= R adds 1 too many.
long long count_upto(const vector<long long>& a, long long x) {
    int l = 0, r = (int)a.size() - 1;
    long long cnt = 0;
    while (l <= r) {
        if (a[l] + a[r] <= x) {
            cnt += r - l + 1;
            l++;
        } else {
            r--;
        }
    }
    return cnt;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        long long L, R;
        cin >> n >> L >> R;
        vector<long long> a(n);
        for (auto& v : a) cin >> v;
        sort(a.begin(), a.end());
        out += to_string(count_upto(a, R) - count_upto(a, L - 1));
        out += '\n';
    }
    cout << out;
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

// a is sorted. Count the pairs i < j with a[i] + a[j] <= x.
long long count_upto(const vector<long long>& a, long long x) {
    int l = 0, r = (int)a.size() - 1;
    long long cnt = 0;
    while (l < r) {
        if (a[l] + a[r] <= x) {
            cnt += r - l;   // viz: take
            l++;
        } else {
            r--;   // viz: drop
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
        long long up_r = count_upto(a, R);
        long long up_l = count_upto(a, L - 1);
        long long ans = up_r - up_l;
        out += to_string(ans);   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}

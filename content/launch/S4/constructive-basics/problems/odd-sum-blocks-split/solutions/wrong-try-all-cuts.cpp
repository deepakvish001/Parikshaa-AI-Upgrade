#include <bits/stdc++.h>
using namespace std;

// Tries every set of cut points with a depth-first search: the next booklet may end at any page
// where its total is odd, and the last booklet takes the rest. Correct, but when the answer is NO
// with many odd entries it tries about (n / 2)^(k - 1) splits.
int n, k;
vector<long long> a;
vector<int> ends_;

bool search(int start, int left) {
    if (left == 1) {
        long long s = 0;
        for (int i = start; i < n; i++) s += a[i];
        if (s % 2 != 0) { ends_.push_back(n); return true; }
        return false;
    }
    long long s = 0;
    for (int e = start; e <= n - left; e++) {
        s += a[e];
        if (s % 2 != 0) {
            ends_.push_back(e + 1);
            if (search(e + 1, left - 1)) return true;
            ends_.pop_back();
        }
    }
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        cin >> n >> k;
        a.assign(n, 0);
        for (auto &x : a) cin >> x;
        ends_.clear();
        if (search(0, k)) {
            out += "YES\n";
            for (int j = 0; j < k; j++) {
                out += to_string(ends_[j]);
                out += (j + 1 < k ? ' ' : '\n');
            }
        } else {
            out += "NO\n";
        }
    }
    cout << out;
    return 0;
}

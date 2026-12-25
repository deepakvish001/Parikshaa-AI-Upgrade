#include <bits/stdc++.h>
using namespace std;

// Return one answer for every family.
vector<int> lastMoment(int n, const vector<int>& chair, const vector<int>& families) {
    int k = chair.size();
    vector<int> len(n + 2, 0), best(k + 1, 0);
    vector<char> taken(n + 2, 0);
    for (int c : chair) taken[c] = 1;
    int run = 0;
    for (int c = 1; c <= n + 1; c++) {
        if (c <= n && !taken[c]) {
            run++;
        } else if (run) {
            len[c - 1] = len[c - run] = run;
            best[k] = std::max(best[k], run);
            run = 0;
        }
    }
    for (int t = k; t >= 1; t--) {
        int c = chair[t - 1];
        taken[c] = 0;
        int left = c > 1 && !taken[c - 1] ? len[c - 1] : 0;
        int right = c < n && !taken[c + 1] ? len[c + 1] : 0;
        int joined = left + right + 1;
        len[c - left] = len[c + right] = joined;
        best[t - 1] = std::max(best[t], joined);  // viz: free
    }
    vector<int> out;
    for (int f : families) {
        int lo = 0, hi = k + 1;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (best[mid] >= f) lo = mid + 1;
            else hi = mid;
        }
        out.push_back(lo - 1);
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, q;
    cin >> n >> k >> q;
    vector<int> chair(k), families(q);
    for (int& c : chair) cin >> c;
    for (int& f : families) cin >> f;
    for (int a : lastMoment(n, chair, families)) cout << a << ' ';
    cout << '\n';
    return 0;
}

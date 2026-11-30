#include <bits/stdc++.h>
using namespace std;

// Pick / not-pick over the items w[i..end-1]: append the sum of every choice to out.
// Sums reach 3.6 * 10^13, so everything is long long.
void listSums(const vector<long long>& w, int i, int end, long long s, vector<long long>& out) {
    if (i == end) {
        out.push_back(s);  // viz: half
        return;
    }
    listSums(w, i + 1, end, s + w[i], out);
    listSums(w, i + 1, end, s, out);
}

long long bestLoad(const vector<long long>& w, long long W) {
    int n = w.size();
    int mid = n / 2;
    vector<long long> first, second;
    listSums(w, 0, mid, 0, first);
    listSums(w, mid, n, 0, second);
    sort(second.begin(), second.end());
    long long best = 0;
    for (long long x : first) {
        if (x > W) continue;
        // upper_bound gives the first sum > W - x; the one before it is the largest <= W - x.
        // second[0] is 0 (the empty choice), so it always exists once x <= W.
        long long y = *(upper_bound(second.begin(), second.end(), W - x) - 1);
        if (x + y > best) {
            best = x + y;  // viz: best
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long W;
    cin >> n >> W;
    vector<long long> w(n);
    for (long long& x : w) cin >> x;
    cout << bestLoad(w, W) << '\n';
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

// Return the smallest possible sum of gaps around the ring.
long long leastGaps(const vector<int>& l, const vector<int>& r) {
    int n = l.size();
    int s = max_element(l.begin(), l.end()) - l.begin();
    int price = l[s];
    long long total = 0;
    for (int t = 1; t < n; t++) {
        int i = (s + t) % n;
        int nxt = min(max(price, l[i]), r[i]);
        total += abs(nxt - price);
        price = nxt;  // viz: move
    }
    return total + abs(price - l[s]);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> l(n), r(n);
    for (int i = 0; i < n; i++) cin >> l[i] >> r[i];
    cout << leastGaps(l, r) << '\n';
    return 0;
}

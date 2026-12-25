#include <bits/stdc++.h>
using namespace std;

// Return {r, reached}.
pair<long long, int> shortestRope(long long px, long long py, const vector<long long>& x, const vector<long long>& y, int k) {
    int n = x.size();
    vector<long long> far(n);
    for (int i = 0; i < n; i++) {
        far[i] = (x[i] - px) * (x[i] - px) + (y[i] - py) * (y[i] - py);  // viz: measure
    }
    sort(far.begin(), far.end());
    long long want = far[k - 1];
    long long r = (long long)sqrt((double)want);
    while (r > 0 && r * r >= want) r--;
    while (r * r < want) r++;
    int reached = upper_bound(far.begin(), far.end(), r * r) - far.begin();
    return {r, reached};
}

int main() {
    int n, k;
    long long px, py;
    cin >> n >> k >> px >> py;
    vector<long long> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    auto a = shortestRope(px, py, x, y, k);
    cout << a.first << ' ' << a.second << '\n';
    return 0;
}

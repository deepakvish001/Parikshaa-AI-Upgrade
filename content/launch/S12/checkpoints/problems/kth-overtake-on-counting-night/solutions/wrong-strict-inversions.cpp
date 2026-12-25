#include <bits/stdc++.h>
using namespace std;

static const long long SCALE = 1LL << 28;
static long long mergeCount(vector<long long>& v, vector<long long>& t, int l, int r) {
    if (r - l < 2) return 0;
    int mid = (l + r) / 2;
    long long total = mergeCount(v, t, l, mid) + mergeCount(v, t, mid, r);
    int i = l, j = mid, o = l;
    while (i < mid && j < r) {
        if (v[i] <= v[j]) t[o++] = v[i++];
        else { total += mid - i; t[o++] = v[j++]; }
    }
    while (i < mid) t[o++] = v[i++];
    while (j < r) t[o++] = v[j++];
    for (int x = l; x < r; x++) v[x] = t[x];
    return total;
}
// Return {p, q} with the time p / q of the k-th overtake, or {-1, -1}.
pair<long long, long long> kthOvertake(const vector<int>& a, const vector<int>& b, long long k) {
    int n = a.size();
    vector<pair<int, int>> lines;
    for (int i = 0; i < n; i++) lines.push_back({a[i], b[i]});  // viz: line
    sort(lines.begin(), lines.end());
    long long same = 0, run = 1;
    for (int i = 1; i < n; i++) {
        run = lines[i] == lines[i - 1] ? run + 1 : 1;
        same += run - 1;
    }
    vector<long long> v(n), t(n);
    auto met = [&](long long m) {
        for (int i = 0; i < n; i++) v[i] = lines[i].first * SCALE + lines[i].second * m;
        return mergeCount(v, t, 0, n) - same;
    };
    long long low = 1, high = 1000000 * SCALE;
    if (met(high) < k) return {-1, -1};
    while (low < high) {
        long long mid = (low + high) / 2;
        if (met(mid) >= k) high = mid;
        else low = mid + 1;
    }
    long long q = 1;
    while ((low % SCALE) * q % SCALE >= q) q++;  // viz: try
    return {low / SCALE * q + (low % SCALE) * q / SCALE, q};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<int> a(n), b(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> b[i];
    auto [p, q] = kthOvertake(a, b, k);
    if (p < 0) cout << -1 << '\n';
    else cout << p << ' ' << q << '\n';
    return 0;
}

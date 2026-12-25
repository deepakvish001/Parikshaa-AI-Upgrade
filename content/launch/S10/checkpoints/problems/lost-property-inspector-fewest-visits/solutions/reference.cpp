#include <bits/stdc++.h>
using namespace std;

// Item i is there from day a[i] to day b[i]. Return {fewest visit days, number of such sets}.
pair<int, long long> planVisits(const vector<int>& a, const vector<int>& b) {
    const long long mod = 1000000007;
    int end = *max_element(b.begin(), b.end()) + 1;
    vector<int> start(end + 1, 0), fewest(end + 1, 0);
    for (size_t i = 0; i < a.size(); i++) start[b[i]] = std::max(start[b[i]], a[i]);
    vector<long long> total(end + 2, 0);
    total[1] = 1;
    int low = 0, stop = 0;
    long long ways = 0;
    for (int y = 1; y <= end; y++) {
        low = std::max(low, start[y - 1]);
        int least = fewest[low];
        while (stop < y && fewest[stop] <= least) stop++;
        fewest[y] = least + 1;
        ways = (total[stop] - total[low] + mod) % mod;  // viz: day
        total[y + 1] = (total[y] + ways) % mod;
    }
    return {fewest[end] - 1, ways};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n), b(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> b[i];
    auto [visits, ways] = planVisits(a, b);
    cout << visits << ' ' << ways << '\n';
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

// pts holds (x, y). Return the number of blocked pairs.
long long blockedPairs(int n, long long fx, long long fy, const vector<pair<long long, long long>>& pts) {
    map<pair<long long, long long>, int> seen;
    long long total = 0;
    for (auto& p : pts) {
        long long dx = p.first - fx, dy = p.second - fy;
        long long g = __gcd(llabs(dx), llabs(dy));
        dx /= g;
        dy /= g;
        auto it = seen.find({-dx, -dy});
        if (it != seen.end()) total += it->second;  // viz: scout
        seen[{dx, dy}]++;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long fx, fy;
    cin >> n >> fx >> fy;
    vector<pair<long long, long long>> pts(n);
    for (auto& p : pts) cin >> p.first >> p.second;
    cout << blockedPairs(n, fx, fy, pts) << '\n';
    return 0;
}

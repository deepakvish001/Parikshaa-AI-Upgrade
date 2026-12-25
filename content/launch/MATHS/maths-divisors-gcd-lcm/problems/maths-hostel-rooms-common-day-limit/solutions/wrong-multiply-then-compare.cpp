#include <bits/stdc++.h>
using namespace std;

long long common(long long x, long long y) {
    while (y) { long long t = x % y; x = y; y = t; }
    return x;
}

int longestBlock(const vector<int>& p, long long limit) {
    vector<pair<long long, int>> ends, fresh;
    int best = 0;
    for (int r = 0; r < (int)p.size(); r++) {
        long long x = p[r];
        fresh.clear();
        if (x <= limit) fresh.push_back({x, r});
        for (auto& e : ends) {
            long long value = e.first;
            long long factor = x / common(value, x);
            value = (long long)((unsigned long long)value * (unsigned long long)factor);
            if (value > limit) continue;
            if (!fresh.empty() && fresh.back().first == value) fresh.back().second = e.second;
            else fresh.push_back({value, e.second});
        }
        ends.swap(fresh);
        if (!ends.empty()) best = std::max(best, r - ends.back().second + 1); // viz: room
    }
    return best;
}

int main() {
    int n;
    long long limit;
    cin >> n >> limit;
    vector<int> p(n);
    for (int& x : p) cin >> x;
    cout << longestBlock(p, limit) << "\n";
}

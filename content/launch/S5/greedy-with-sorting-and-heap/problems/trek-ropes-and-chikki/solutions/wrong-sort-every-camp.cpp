#include <bits/stdc++.h>
using namespace std;

// Wrong (too slow): correct idea without a heap. At every camp it copies all the climbs so far,
// sorts them, gives the ropes to the biggest and checks the rest against the energy.
// That is O(n^2 log n) for 10^5 camps.
int farthestCamp(const vector<long long>& h, int ropes, long long energy) {
    int n = h.size();
    vector<long long> climbs;
    for (int i = 0; i + 1 < n; i++) {
        long long d = h[i + 1] - h[i];
        if (d <= 0) continue;
        climbs.push_back(d);
        vector<long long> c = climbs;
        sort(c.begin(), c.end());
        long long paid = 0;
        for (int j = 0; j + ropes < (int)c.size(); j++) paid += c[j];
        if (paid > energy) return i;
    }
    return n - 1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, k;
        long long e;
        cin >> n >> k >> e;
        vector<long long> h(n);
        for (auto& x : h) cin >> x;
        out += to_string(farthestCamp(h, k, e));
        out += '\n';
    }
    cout << out;
    return 0;
}

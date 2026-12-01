#include <bits/stdc++.h>
using namespace std;

// Wrong: pays with energy while it can, and uses a rope only when the energy is not enough.
// A big early climb eats the energy that many small later climbs needed.
int farthestCamp(const vector<long long>& h, int ropes, long long energy) {
    int n = h.size();
    for (int i = 0; i + 1 < n; i++) {
        long long d = h[i + 1] - h[i];
        if (d <= 0) continue;
        if (energy >= d) energy -= d;
        else if (ropes > 0) ropes--;
        else return i;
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

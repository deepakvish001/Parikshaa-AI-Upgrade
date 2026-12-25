#include <bits/stdc++.h>
using namespace std;

// Return the smallest total loss with at most one boat on the side crane.
long long leastLoss(long long d, const vector<int>& t, const vector<int>& w) {
    vector<pair<int, int>> boats;
    long long later = 0;
    for (size_t i = 0; i < t.size(); i++) {
        boats.push_back({t[i], w[i]});
        later += w[i];
    }
    sort(boats.begin(), boats.end(), [](const pair<int, int>& p, const pair<int, int>& q) {
        return (long long)p.first * q.second < (long long)q.first * p.second;
    });
    long long clock = 0, total = 0, best = 0;
    for (const auto& b : boats) {
        long long need = b.first, rate = b.second;
        clock += need;
        later -= rate;
        total += rate * clock;
        long long gain = rate * clock + need * later - rate * (need + d);  // viz: boat
        if (rate == *max_element(w.begin(), w.end()) && gain > best) {
            best = gain;  // viz: better
        }
    }
    return total - best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long d;
    cin >> n >> d;
    vector<int> t(n), w(n);
    for (int i = 0; i < n; i++) cin >> t[i] >> w[i];
    cout << leastLoss(d, t, w) << '\n';
    return 0;
}

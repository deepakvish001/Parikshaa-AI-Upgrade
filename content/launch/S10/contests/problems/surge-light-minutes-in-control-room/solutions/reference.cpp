#include <bits/stdc++.h>
using namespace std;

// times is sorted. Return {minutes with the light on, number of stretches}.
pair<long long, long long> surgeReport(const vector<long long>& times, long long w, int k) {
    long long total = 0, stretches = 0, last = -1;
    for (int i = k - 1; i < (int)times.size(); i++) {
        long long start = times[i], stop = times[i - k + 1] + w;  // viz: group
        if (start >= stop) continue;
        if (start > last) {
            stretches++;
            total += stop - start;
        } else {
            total += stop - last;
        }
        last = stop;  // viz: lit
    }
    return {total, stretches};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long w;
    cin >> n >> w >> k;
    vector<long long> times(n);
    for (auto& t : times) cin >> t;
    auto [total, stretches] = surgeReport(times, w, k);
    cout << total << ' ' << stretches << '\n';
    return 0;
}

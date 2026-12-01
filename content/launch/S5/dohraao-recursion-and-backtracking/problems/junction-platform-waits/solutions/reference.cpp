#include <bits/stdc++.h>
using namespace std;

// Returns {trains that waited, total minutes of waiting}.
pair<long long, long long> platformWaits(const vector<long long>& mainTimes, const vector<long long>& branchTimes,
                                         long long a, long long b) {
    // Both lists are sorted. Merge them with two pointers: the train that arrives
    // first uses the platform first, and on a tie the main-line train goes first.
    size_t n = mainTimes.size(), m = branchTimes.size();
    size_t i = 0, j = 0;
    long long freeAt = 0;  // the minute the platform is free again
    long long waited = 0;
    long long total = 0;  // can reach about 5 * 10^13: long long
    while (i < n || j < m) {
        long long arrive, dur;
        if (j == m || (i < n && mainTimes[i] <= branchTimes[j])) {
            arrive = mainTimes[i]; dur = a;  // viz: main
            i++;
        } else {
            arrive = branchTimes[j]; dur = b;  // viz: branch
            j++;
        }
        // The train starts when it has arrived and the platform is free.
        long long start = max(arrive, freeAt);
        long long wait = start - arrive;
        if (wait > 0) {
            waited++;
            total += wait;
        }
        freeAt = start + dur;  // viz: serve
    }
    return {waited, total};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    long long a, b;
    cin >> n >> m >> a >> b;
    vector<long long> mainTimes(n), branchTimes(m);
    for (auto& x : mainTimes) cin >> x;
    for (auto& x : branchTimes) cin >> x;
    auto [waited, total] = platformWaits(mainTimes, branchTimes, a, b);
    cout << waited << ' ' << total << '\n';
    return 0;
}

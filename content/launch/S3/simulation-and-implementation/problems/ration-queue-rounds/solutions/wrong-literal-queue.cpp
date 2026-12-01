#include <bits/stdc++.h>
using namespace std;

// WRONG (too slow): plays the queue visit by visit. The number of visits is the sum of
// ceil(a_i / k): with k = 1 and needs near 10^9 that is about 8 * 10^13 visits.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    deque<pair<int, long long>> q;
    for (int i = 0; i < n; i++) {
        long long need;
        cin >> need;
        q.push_back({i + 1, need});
    }
    string out;
    while (!q.empty()) {
        auto [who, left] = q.front();
        q.pop_front();
        left -= min(k, left);
        if (left == 0) {
            if (!out.empty()) out += ' ';
            out += to_string(who);
        } else {
            q.push_back({who, left});
        }
    }
    cout << out << '\n';
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

// Round robin on a queue of (student, minutes left), with time jumps over rounds where nobody finishes.
// Times reach about 2 * 10^12, so everything is long long.
vector<long long> finishTimes(const vector<long long>& p, long long s) {
    int n = p.size();
    vector<long long> fin(n, 0);
    queue<pair<int, long long>> line;
    for (int i = 0; i < n; i++) line.push({i, p[i]});
    long long t = 0;
    while (!line.empty()) {
        int m = line.size();
        // k full rounds can be skipped: every student still needs more than k * s minutes after them.
        long long k = LLONG_MAX;
        for (int r = 0; r < m; r++) {
            pair<int, long long> e = line.front();
            line.pop();
            k = min(k, (e.second - 1) / s);
            line.push(e);
        }
        t += k * s * m;  // viz: jump
        for (int r = 0; r < m; r++) {
            pair<int, long long> e = line.front();
            line.pop();
            long long left = e.second - k * s;
            long long use = min(s, left);
            t += use;
            if (left == use) {
                fin[e.first] = t;  // viz: done
            } else {
                line.push({e.first, left - use});  // viz: back
            }
        }
    }
    return fin;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long s;
    cin >> n >> s;
    vector<long long> p(n);
    for (auto& x : p) cin >> x;
    vector<long long> fin = finishTimes(p, s);
    string out;
    for (long long f : fin) {
        out += to_string(f);
        out += '\n';
    }
    cout << out;
    return 0;
}

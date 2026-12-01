#include <bits/stdc++.h>
using namespace std;

// Slow idea: simulate every single turn with a queue. Correct, but the number of turns is the sum of
// ceil(p / s), which is about 2 * 10^12 when s = 1 and p is near 10^9.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long s;
    cin >> n >> s;
    queue<pair<int, long long>> line;
    for (int i = 0; i < n; i++) {
        long long p;
        cin >> p;
        line.push({i, p});
    }
    vector<long long> fin(n);
    long long t = 0;
    while (!line.empty()) {
        auto [i, left] = line.front();
        line.pop();
        long long use = min(s, left);
        t += use;
        if (left == use) fin[i] = t;
        else line.push({i, left - use});
    }
    string out;
    for (long long f : fin) out += to_string(f) + "\n";
    cout << out;
    return 0;
}

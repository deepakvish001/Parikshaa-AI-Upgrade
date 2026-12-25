#include <bits/stdc++.h>
using namespace std;

// Return {heaviest, a[0], ..., a[n-1]}, or {-1}.
vector<long long> rebuildRing(int n, int k, const vector<long long>& b) {
    int g = n, r = k;
    while (r) {
        int t = g % r;
        g = r;
        r = t;
    }
    vector<long long> rise(n), low(g, 0), high(g, 0);
    for (int start = 0; start < g; start++) {
        int at = start;
        long long value = 0;
        for (int step = 0; step < n / g; step++) {
            rise[at] = value;  // viz: walk
            low[start] = max(low[start], -value);
            high[start] = max(high[start], value);
            value += b[(at + 1) % n] - b[at];
            at = (at + k) % n;
        }
        if (value != 0) return {-1};
    }
    long long first = 0;
    for (int j = 0; j < k; j++) first += rise[j];
    long long times = k / g, rest = b[0] - first;
    if (rest % times != 0) return {-1};
    long long need = rest / times, lows = 0, highs = 0;
    for (int s = 0; s < g; s++) {
        lows += low[s];
        highs += high[s];
    }
    if (need < lows) return {-1};
    long long top = (need + highs + g - 1) / g;
    for (int s = 0; s < g; s++) top = max(top, low[s] + high[s]);
    vector<long long> shift = low;
    long long extra = need - lows;
    for (int s = 0; s < g; s++) {
        long long add = min(extra, top - high[s] - shift[s]);
        shift[s] += add;  // viz: pour
        extra -= add;
    }
    vector<long long> answer = {top};
    for (int i = 0; i < n; i++) answer.push_back(shift[i % g] + rise[i]);
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> b(n);
    for (auto& v : b) cin >> v;
    vector<long long> answer = rebuildRing(n, k, b);
    cout << answer[0] << '\n';
    for (size_t i = 1; i < answer.size(); i++) cout << answer[i] << (i + 1 < answer.size() ? " " : "\n");
    return 0;
}

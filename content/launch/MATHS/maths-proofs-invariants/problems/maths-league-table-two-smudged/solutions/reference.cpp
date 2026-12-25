#include <bits/stdc++.h>
using namespace std;

bool fits(const vector<long long>& rows, long long x, long long y) {
    long long running = 0, k = 0;
    size_t i = 0;
    long long extra[2] = {min(x, y), max(x, y)};
    int e = 0;
    while (i < rows.size() || e < 2) {
        long long points;
        if (e < 2 && (i >= rows.size() || extra[e] <= rows[i])) points = extra[e++];
        else points = rows[i++];
        running += points;
        k++;
        if (running < k * (k - 1)) return false;
    }
    return true;
}

// Return {smallest, largest} points of team A, or {-1, -1} when impossible.
pair<long long, long long> smudgedRange(int n, vector<long long> known) {
    sort(known.begin(), known.end());
    long long total = 0;
    for (long long points : known) {
        total += points;  // viz: add
    }
    long long rest = (long long)n * (n - 1) - total;
    if (rest < 0 || !fits(known, rest / 2, rest - rest / 2)) return {-1, -1};
    long long lo = 0, hi = rest / 2;
    while (lo < hi) {
        long long mid = (lo + hi) / 2;  // viz: try
        if (fits(known, mid, rest - mid)) hi = mid;
        else lo = mid + 1;
    }
    return {lo, rest - lo};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> known(n - 2);
    for (auto& x : known) cin >> x;
    auto [low, high] = smudgedRange(n, known);
    if (low < 0) cout << -1 << '\n';
    else cout << low << ' ' << high << '\n';
    return 0;
}

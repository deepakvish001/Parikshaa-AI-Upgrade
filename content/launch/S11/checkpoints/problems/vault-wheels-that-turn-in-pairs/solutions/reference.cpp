#include <bits/stdc++.h>
using namespace std;

long long fewestPresses(int n, long long m, const vector<long long>& d) {
    vector<long long> want(n), base(n, 0);
    for (int i = 0; i < n; i++) want[i] = (m - d[i]) % m;
    for (int i = 1; i < n; i++) base[i] = (want[i] - base[i - 1] + m) % m;  // viz: chain
    if (n % 2) {
        long long k = (want[0] - base[n - 1] + m) % m;  // viz: close
        auto total = [&](long long t) {
            long long sum = 0;
            for (int i = 0; i < n; i++) sum += (base[i] + (i % 2 ? m - t : t)) % m;
            return sum;
        };
        if (m % 2) return total(k % 2 ? (k + m) / 2 : k / 2);
        if (k % 2) return -1;
        return min(total(k / 2), total(k / 2 + m / 2));  // viz: done
    }
    if (base[n - 1] != want[0]) return -1;
    vector<long long> up, down;
    long long start = 0;
    for (int i = 0; i < n; i++) {
        (i % 2 ? down : up).push_back(base[i]);
        start += base[i];
    }
    sort(up.begin(), up.end());
    sort(down.begin(), down.end());
    long long best = start;
    int half = n / 2, below = 0;
    for (int j = half - 1; j >= 0 && up[j] != 0; j--) {
        long long t = m - up[j];
        while (below < half && down[below] < t) below++;
        if (j == 0 || up[j - 1] != up[j]) best = min(best, start - m * (half - j) + m * below);
    }
    return best;
}

int main() {
    int n;
    long long m;
    cin >> n >> m;
    vector<long long> d(n);
    for (auto& x : d) cin >> x;
    cout << fewestPresses(n, m, d) << endl;
    return 0;
}

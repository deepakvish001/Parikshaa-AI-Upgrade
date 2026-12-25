#include <bits/stdc++.h>
using namespace std;

// Return the smallest (P + sum of a) * (Q + sum of b) over k chosen puzzles.
long long smallestProduct(int n, int k, long long P, long long Q, const vector<int>& a, const vector<int>& b) {
    typedef pair<long long, long long> Kit;
    vector<long long> keys(n);
    auto lowest = [&](long long x, long long y) {
        for (int i = 0; i < n; i++) keys[i] = (x * a[i] + y * b[i]) * n + i;
        nth_element(keys.begin(), keys.begin() + (k - 1), keys.end());
        Kit kit(P, Q);
        for (int j = 0; j < k; j++) {
            kit.first += a[keys[j] % n];
            kit.second += b[keys[j] % n];
        }
        return kit;
    };
    const long long big = 30000000;
    Kit light = lowest(big, 1), cheap = lowest(1, big);
    long long best = min(light.first * light.second, cheap.first * cheap.second);
    vector<pair<Kit, Kit>> todo = {{light, cheap}};
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (a[i] < a[j] && b[i] > b[j]) {
                for (int e = -1; e <= 1; e += 2) {
                    Kit c = lowest(30000LL * (b[i] - b[j]) + e, 30000LL * (a[j] - a[i]));
                    best = min(best, c.first * c.second);
                }
            }
        }
    }
    while (!todo.empty()) {
        auto [s, t] = todo.back();
        todo.pop_back();
        long long x = s.second - t.second, y = t.first - s.first;
        Kit c = lowest(x, y);
        best = min(best, c.first * c.second);  // viz: segment
        if (x * c.first + y * c.second < x * s.first + y * s.second) {
            todo.push_back({c, t});
            todo.push_back({s, c});
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long P, Q;
    cin >> n >> k >> P >> Q;
    vector<int> a(n), b(n);
    for (int& x : a) cin >> x;
    for (int& x : b) cin >> x;
    cout << smallestProduct(n, k, P, Q, a, b) << '\n';
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

// flights[i] = {u, v, w}. Return false if n cannot be reached; else put the smallest total in fare.
bool cheapestFare(int n, const vector<array<int, 3>>& flights, long long& fare) {
    const long long INF = LLONG_MAX / 4;
    vector<long long> best(n + 1, INF);
    best[1] = 0;
    for (int round = 1; round < n; round++) {
        bool changed = false;
        for (const auto& [u, v, w] : flights) {
            if (best[u] < INF && best[u] + w < best[v]) {
                best[v] = best[u] + w;  // viz: lower
                changed = true;
            }
        }
        if (!changed) break;
    }
    fare = best[n];
    return best[n] < INF;
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> flights(m);
    for (auto& f : flights) cin >> f[0] >> f[1] >> f[2];
    long long fare = 0;
    if (cheapestFare(n, flights, fare)) cout << fare << '\n';
    else cout << "unreachable\n";
    return 0;
}

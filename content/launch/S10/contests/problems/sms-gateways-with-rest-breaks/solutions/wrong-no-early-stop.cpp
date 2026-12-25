#include <bits/stdc++.h>
using namespace std;

struct Gate {
    long long a, c, r;
};

long long sentBy(long long t, long long k, const vector<Gate>& gates) {
    long long total = 0;
    for (const Gate& g : gates) {
        long long cycle = g.c * g.a + g.r;
        long long full = t / cycle;
        total += full * g.c + min(g.c, (t - full * cycle) / g.a);

    }
    return total;
}

long long earliestTime(long long k, const vector<Gate>& gates) {
    long long low = 0;
    long long high = 2000000000000000000LL;
    while (high - low > 1) {
        long long mid = low + (high - low) / 2;
        long long got = sentBy(mid, k, gates);  // viz: try
        if (got >= k) high = mid;
        else low = mid;
    }
    return high;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<Gate> gates(n);
    for (auto& g : gates) cin >> g.a >> g.c >> g.r;
    cout << earliestTime(k, gates) << '\n';
    return 0;
}

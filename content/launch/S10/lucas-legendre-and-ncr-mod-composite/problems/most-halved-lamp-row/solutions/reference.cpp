#include <bits/stdc++.h>
using namespace std;

pair<long long, long long> deepestSplit(long long n, long long p) {
    long long top = 1;
    int places = 0;
    while (top <= n / p) {
        top *= p;  // viz: place
        places++;
    }
    int stuck = 0;
    for (long long rest = n; stuck < places && rest % p == p - 1; rest /= p) stuck++;
    long long depth = places - stuck;
    return {depth, depth ? n % top + 1 : 0};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long n, p;
        cin >> n >> p;
        auto [depth, k] = deepestSplit(n, p);
        cout << depth << ' ' << k << '\n';
    }
    return 0;
}

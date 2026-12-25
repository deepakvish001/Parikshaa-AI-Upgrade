#include <bits/stdc++.h>
using namespace std;

pair<long long, int> bestFinal(long long start, long long low, long long high, int k, const vector<int>& delta) {
    int n = delta.size();
    const long long far = 1000000000000000000LL;
    vector<long long> shift(n + 1, 0), a(n + 1, -far), b(n + 1, far);
    for (int i = n - 1; i >= 0; i--) {
        shift[i] = delta[i] + shift[i + 1];
        a[i] = min(b[i + 1], max(a[i + 1], low + shift[i + 1]));
        b[i] = min(b[i + 1], max(a[i + 1], high + shift[i + 1]));
    }
    long long best = -1, rating = start;
    int at = 0;
    for (int first = 0; first + k <= n; first++) {
        int j = first + k;
        long long total = min(b[j], max(a[j], rating + shift[j]));  // viz: join
        if (total > best) best = total, at = first + 1;
        rating = min(high, max(low, rating + delta[first]));
    }
    return {best, at};
}

int main() {
    int n, k;
    long long start, low, high;
    cin >> n >> k >> start >> low >> high;
    vector<int> delta(n);
    for (int& d : delta) cin >> d;
    auto [best, at] = bestFinal(start, low, high, k, delta);
    cout << best << ' ' << at << '\n';
    return 0;
}

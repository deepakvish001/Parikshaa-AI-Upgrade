#include <bits/stdc++.h>
using namespace std;

// Wrong: the pair recursion with an off-by-one in the odd case. For odd m = 2h + 1, the size
// m + 1 = 2h + 2 splits into (h + 1) + (h + 1), but this code copies the even-case line and
// splits it into h + (h + 1). work(m + 1) comes out too small, and the error climbs up the levels.
pair<long long, long long> workPair(long long m) {
    if (m == 1) return {0, 2};
    long long h = m / 2;
    pair<long long, long long> sub = workPair(h);
    long long a = sub.first, b = sub.second;
    if (m % 2 == 0) return {m + 2 * a, m + 1 + a + b};
    return {m + a + b, m + 1 + a + b};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        cout << workPair(n).first << '\n';
    }
    return 0;
}

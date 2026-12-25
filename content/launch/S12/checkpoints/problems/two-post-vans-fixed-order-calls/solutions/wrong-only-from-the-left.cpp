#include <bits/stdc++.h>
using namespace std;

struct Side {
    long long w, add = 0, low = LLONG_MAX / 4;
    vector<long long> left, right;

    void put(int k, long long y, long long value) {
        int size = left.size() - 1;
        for (int i = k; i <= size; i += i & -i) left[i] = min(left[i], value - w * y);
        for (int i = size + 1 - k; i <= size; i += i & -i) right[i] = min(right[i], value + w * y);
        low = min(low, value);
    }

    long long ask(int k, long long at) const {
        int size = left.size() - 1;
        long long a = LLONG_MAX / 4, b = LLONG_MAX / 4;
        for (int i = k; i > 0; i &= i - 1) a = min(a, left[i]);
        for (int i = size + 1 - k; i > 0; i &= i - 1) b = min(b, right[i]);
        return (a < LLONG_MAX / 4 ? a + w * at : b - w * at) + add;
    }
};

// x lists the calls in order. Return the smallest total cost.
long long cheapestTrips(long long p, long long q, long long s, long long t, const vector<long long>& x) {
    vector<long long> spots(x);
    spots.push_back(s);
    spots.push_back(t);
    sort(spots.begin(), spots.end());
    spots.erase(unique(spots.begin(), spots.end()), spots.end());
    auto index = [&](long long v) { return int(lower_bound(spots.begin(), spots.end(), v) - spots.begin()) + 1; };
    Side a, b;
    a.w = q;
    b.w = p;
    for (Side* side : {&a, &b}) {
        side->left.assign(spots.size() + 1, LLONG_MAX / 4);
        side->right.assign(spots.size() + 1, LLONG_MAX / 4);
    }
    long long r = x[0];
    a.put(index(t), t, p * llabs(r - s));
    b.put(index(s), s, q * llabs(r - t));
    for (size_t i = 1; i < x.size(); i++) {
        long long at = x[i];
        long long newA = b.ask(index(at), at);
        long long newB = a.ask(index(at), at);
        a.add += p * llabs(at - r);
        b.add += q * llabs(at - r);  // viz: same
        a.put(index(r), r, newA - a.add);
        b.put(index(r), r, newB - b.add);  // viz: switch
        r = at;
    }
    return min(a.low + a.add, b.low + b.add);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long p, q, s, t;
    cin >> n >> p >> q >> s >> t;
    vector<long long> x(n);
    for (auto& v : x) cin >> v;
    cout << cheapestTrips(p, q, s, t, x) << '\n';
    return 0;
}

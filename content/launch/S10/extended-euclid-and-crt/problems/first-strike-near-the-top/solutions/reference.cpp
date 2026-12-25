#include <bits/stdc++.h>
using namespace std;

// Return {k, mark}: the first strike k >= 1 after which the hand is within w marks of 0.
pair<long long, long long> nearTop(long long m, long long v, long long w) {
    long long far = m, near = v, before = 0, now = 1;
    while (near > w) {
        long long q = far / near;
        long long rest = far - q * near;  // viz: step
        far = near;
        near = rest;
        long long next = before - q * now;
        before = now;
        now = next;
    }
    return {now > 0 ? now : -now, now > 0 ? near : (m - near) % m};  // viz: found
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int T;
    cin >> T;
    while (T--) {
        long long m, v, w;
        cin >> m >> v >> w;
        auto [k, mark] = nearTop(m, v, w);
        cout << k << ' ' << mark << '\n';
    }
    return 0;
}

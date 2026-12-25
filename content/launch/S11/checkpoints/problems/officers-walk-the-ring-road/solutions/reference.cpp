#include <bits/stdc++.h>
using namespace std;

int lastArrival(int n, const vector<long long>& have, const vector<long long>& need) {
    vector<long long> upto(n);
    long long total = 0;
    for (int i = 0; i < n; i++) {
        total += need[i];
        upto[i] = total;
    }
    auto places = [&](long long x) {
        long long turns = x / n, at = x % n;
        if (at < 0) {
            at += n;
            turns--;
        }
        return turns * total + upto[at];
    };
    auto fits = [&](int d) {
        long long low = -(1LL << 62), high = 1LL << 62, before = 0;
        for (int i = 0; i < n; i++) {
            if (have[i] > 0) {
                low = max(low, places(i - d - 1) - before);
                high = min(high, places(i + d) - before - have[i]);  // viz: post
                if (low > high) return false;
            }
            before += have[i];
        }
        return true;
    };
    int left = 0, right = n / 2;
    while (left < right) {
        int mid = (left + right) / 2;
        if (fits(mid)) right = mid;  // viz: test
        else left = mid + 1;
    }
    return left;
}

int main() {
    int n;
    cin >> n;
    vector<long long> have(n), need(n);
    for (auto& x : have) cin >> x;
    for (auto& x : need) cin >> x;
    cout << lastArrival(n, have, need) << endl;
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

// Wrong: for every different number x it checks whether the partner T - x is there (2 copies when
// x is its own partner), then divides by 2 because "each jodi is seen from both ends". A jodi
// {x, x} is seen only once, so halving loses it.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long t;
    cin >> n >> t;
    unordered_map<long long, int> cnt;
    for (int i = 0; i < n; i++) {
        long long v;
        cin >> v;
        cnt[v]++;
    }
    long long hits = 0;
    for (auto &kv : cnt) {
        long long x = kv.first, need = t - x;
        if (need == x) {
            if (kv.second >= 2) hits++;
        } else if (cnt.count(need)) {
            hits++;
        }
    }
    cout << hits / 2 << '\n';
    return 0;
}

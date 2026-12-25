#include <bits/stdc++.h>
using namespace std;

long long bestWeakerBundle(const vector<long long>& codes) {
    long long total = 0;
    for (long long c : codes) {
        total ^= c;  // viz: total
    }
    long long top = 0;
    if (total) top = 1LL << (63 - __builtin_clzll(total));
    long long pivot = 0;
    long long basis[60] = {0};
    for (long long c : codes) {
        long long v = c;
        if (v & top) {
            if (!pivot) pivot = v;
            v ^= pivot;
        }
        while (v) {  // viz: add
            int b = 63 - __builtin_clzll(v);
            if (!basis[b]) {
                basis[b] = v;
                break;
            }
            v ^= basis[b];
        }
    }
    long long best = 0;
    for (int b = 59; b >= 0; b--)
        if ((best ^ basis[b]) > best) best ^= basis[b];
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> codes(n);
    for (auto& c : codes) cin >> c;
    cout << bestWeakerBundle(codes) << '\n';
    return 0;
}

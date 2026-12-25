#include <bits/stdc++.h>
using namespace std;

long long widestCommon(const vector<long long>& a, const vector<long long>& b) {
    long long basis[60] = {0}, part_of[60] = {0}, shared[60] = {0};
    for (int side = 0; side < 2; side++) {
        for (long long value : side == 0 ? a : b) {
            long long v = value, part = side == 0 ? value : 0;
            while (v) {  // viz: reduce
                int top = 63 - __builtin_clzll(v);
                if (!basis[top]) {
                    basis[top] = v;
                    part_of[top] = part;
                    break;
                }
                v ^= basis[top];
                part ^= part_of[top];
            }
            if (v) continue;
            while (part) {
                int top = 63 - __builtin_clzll(part);
                if (!shared[top]) {
                    shared[top] = part;  // viz: share
                    break;
                }
                part ^= shared[top];
            }
        }
    }
    long long best = 0;
    for (int top = 59; top >= 0; top--)
        if ((best ^ shared[top]) > best) best ^= shared[top];
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int x, y;
        cin >> x >> y;
        vector<long long> a(x), b(y);
        for (auto& v : a) cin >> v;
        for (auto& v : b) cin >> v;
        cout << widestCommon(a, b) << '\n';
    }
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

// Return the largest total strength of a set of herbs whose OR of codes is at most L.
long long bestStrength(int L, const vector<int>& code, const vector<int>& strength) {
    vector<int> masks = {L};
    for (int b = 0; b < 30; b++)
        if (L >> b & 1) masks.push_back((L ^ (1 << b)) | ((1 << b) - 1));
    long long best = 0;
    for (int mask : masks) {
        long long total = 0;
        for (size_t i = 0; i < code.size(); i++)
            if ((code[i] | mask) == mask) total += strength[i];  // viz: total
        best = std::max(best, total);  // viz: keep
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, L;
    cin >> n >> L;
    vector<int> code(n), strength(n);
    for (int& x : code) cin >> x;
    for (int& x : strength) cin >> x;
    cout << bestStrength(L, code, strength) << '\n';
    return 0;
}

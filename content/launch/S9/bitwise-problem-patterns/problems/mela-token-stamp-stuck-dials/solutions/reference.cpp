#include <bits/stdc++.h>
using namespace std;

// p is the dial string. Return for every x[i] the smallest matching number that is at least x[i], or -1.
vector<long long> firstTokens(const string& p, int q, const vector<long long>& x) {
    int size = p.size();
    long long one = 0, open = 0;
    for (char c : p) {
        one = one * 2 + (c == '1');
        open = open * 2 + (c == '?');
    }
    vector<long long> result(q);
    for (int i = 0; i < q; i++) {
        long long v = x[i], bad = (v ^ one) & ~open, best = -1;
        if (bad == 0 && (v >> size) == 0) {
            best = v;
        } else {
            for (int b = 0; b < size; b++) {
                if (!((v >> b) & 1) && (((open | one) >> b) & 1) && (bad >> (b + 1)) == 0) {
                    best = ((v >> (b + 1)) << (b + 1)) | (1LL << b) | (one & ((1LL << b) - 1));
                    break;
                }
            }
        }
        result[i] = best;  // viz: ask
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string p;
    int q;
    cin >> p >> q;
    vector<long long> x(q);
    for (auto& v : x) cin >> v;
    for (long long a : firstTokens(p, q, x)) cout << a << '\n';
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

// result has n characters W, L or D. Return the longest balanced length, or 0.
int longestSpell(int n, int p, int q, const string& result) {
    map<long long, int> first;
    first[0] = 0;
    long long total = 0;
    int best = 0;
    for (int i = 1; i <= n; i++) {
        if (result[i - 1] == 'W') total += q;
        else if (result[i - 1] == 'L') total -= p;
        auto it = first.find(total);
        if (it != first.end()) {
            best = std::max(best, i - it->second);  // viz: seen
        } else {
            first[total] = i;  // viz: fresh
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, p, q;
    string result;
    cin >> n >> p >> q >> result;
    cout << longestSpell(n, p, q, result) << '\n';
    return 0;
}

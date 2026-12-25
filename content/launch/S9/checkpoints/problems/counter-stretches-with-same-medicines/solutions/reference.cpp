#include <bits/stdc++.h>
using namespace std;

static unsigned long long weight(int code) {
    unsigned long long z = (unsigned long long)code * 0x9E3779B97F4A7C15ULL + 0x632BE59BD9B4E019ULL;
    z = (z ^ (z >> 30)) * 0xBF58476D1CE4E5B9ULL;
    z = (z ^ (z >> 27)) * 0x94D049BB133111EBULL;
    return z ^ (z >> 31);
}

// Return the number of stretches where both lists hold the same codes the same number of times.
long long matchingStretches(int n, const vector<int>& ordered, const vector<int>& given) {
    vector<unsigned long long> prefix(n + 1, 0);
    for (int i = 0; i < n; i++) {
        prefix[i + 1] = prefix[i] + weight(given[i]) - weight(ordered[i]);  // viz: entry
    }
    sort(prefix.begin(), prefix.end());
    long long total = 0, same = 0;
    for (int i = 1; i <= n; i++) {
        same = prefix[i] == prefix[i - 1] ? same + 1 : 0;
        total += same;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> ordered(n), given(n);
    for (int& x : ordered) cin >> x;
    for (int& x : given) cin >> x;
    cout << matchingStretches(n, ordered, given) << '\n';
    return 0;
}

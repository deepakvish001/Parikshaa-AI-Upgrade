#include <bits/stdc++.h>
using namespace std;

// One pass. count holds the entries seen so far. For entry x, every earlier entry equal to
// K - x makes a pair with it. K - x can reach 3 * 10^9, and the answer can reach about
// 5 * 10^9, so both are long long. find() only reads; count[x]++ then stores x.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    unordered_map<long long, int> count;
    count.reserve(2 * n);
    long long pairs = 0;
    for (int j = 0; j < n; j++) {
        long long x;
        cin >> x;
        long long need = k - x;
        auto it = count.find(need);
        if (it != count.end()) pairs += it->second;                            // viz: look
        count[x]++;                                                            // viz: store
    }
    cout << pairs << '\n';
    return 0;
}

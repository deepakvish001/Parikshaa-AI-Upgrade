#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

long long ways(const vector<int>& first, const vector<int>& second, vector<long long>& memo, int a, int b, int size) {
    if (size == 0) return 1;
    long long& saved = memo[(a * 61 + b) * 61 + size];
    if (saved >= 0) return saved;
    long long total = 0;
    for (int k = 0; k < size; k++) {
        if (second[b + k] != first[a]) continue;
        long long left = ways(first, second, memo, a + 1, b, k);
        long long right = ways(first, second, memo, a + 1 + k, b + k + 1, size - 1 - k);
        total = (total + left * right) % MOD;
    }
    saved = total;  // viz: save
    return saved;
}
// Return the number of charts modulo 1000000007.
long long countCharts(const vector<int>& first, const vector<int>& second) {
    vector<long long> memo(61 * 61 * 61, -1);
    return ways(first, second, memo, 0, 0, first.size());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> first(n), second(n);
    for (int& x : first) cin >> x;
    for (int& x : second) cin >> x;
    cout << countCharts(first, second) << '\n';
    return 0;
}

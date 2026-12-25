#include <bits/stdc++.h>
using namespace std;

int countBundles(const string& s, int D) {
    const long long MOD = 1000000007;
    int n = s.size();
    int offset = 2 * n + 2, size = 4 * n + 5;
    vector<long long> bucket(size, 0);
    auto at = [&](int i) { return i >= 0 && i < size ? bucket[i] : 0LL; };
    bucket[offset] = 1;
    int total = offset;
    long long window = 1, ways = 1;
    for (char ch : s) {
        if (ch == 'C') {
            total++;
            window += at(total + D) - at(total - D - 1);
        } else {
            total--;
            window += at(total - D) - at(total + D + 1);
        }
        window = (window % MOD + MOD) % MOD;
        ways = window;  // viz: add
        bucket[total] = (bucket[total] + ways) % MOD;
        window += ways;
    }
    return ways;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, D;
    string s;
    cin >> n >> D >> s;
    cout << countBundles(s, D) << '\n';
    return 0;
}

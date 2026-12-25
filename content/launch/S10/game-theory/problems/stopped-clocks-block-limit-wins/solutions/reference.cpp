#include <bits/stdc++.h>
using namespace std;

// ranges: {l, r}. big is M. Return the number of limits in 1..M where the second keeper wins.
long long countLimits(int m, long long big, const vector<pair<long long, long long>>& ranges) {
    long long gray = 0, plain = 0;
    for (auto& range : ranges) {
        long long a = range.first - 1, r = range.second;
        gray ^= r ^ (r >> 1) ^ a ^ (a >> 1);
        plain ^= r ^ a;
    }
    long long cnt = 0;
    for (long long power = 1; power <= big; power *= 2) {  // viz: level
        long long value = (gray & (power - 1)) | (plain & power);
        if (value == 0) {
            long long last = 2 * power - 1 < big ? 2 * power - 1 : big;
            cnt += last - power + 1;  // viz: good
        }
    }
    return cnt;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    long long big;
    cin >> m >> big;
    vector<pair<long long, long long>> ranges(m);
    for (auto& range : ranges) cin >> range.first >> range.second;
    cout << countLimits(m, big, ranges) << '\n';
    return 0;
}

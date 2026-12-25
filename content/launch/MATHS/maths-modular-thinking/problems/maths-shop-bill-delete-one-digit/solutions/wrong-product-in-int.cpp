#include <bits/stdc++.h>
using namespace std;

// Return {smallest remainder, position from 1}.
pair<long long, int> bestDelete(const string& s, long long k) {
    int n = s.size();
    vector<long long> suf(n + 1, 0), power(n + 1, 1 % k);
    for (int i = n - 1; i >= 0; i--) {
        int length = n - 1 - i;
        suf[i] = ((s[i] - '0') * power[length] + suf[i + 1]) % k;
        power[length + 1] = power[length] * 10 % k;
    }
    long long best = k, pre = 0;
    int where = 0;
    for (int i = 0; i < n; i++) {
        int value = (int)((int)((unsigned)pre * (unsigned)power[n - 1 - i]) + (int)suf[i + 1]) % (int)k;
if (value < 0) value += k;
        if (value < best) {
            best = value;
            where = i + 1;
        }
        pre = (pre * 10 + (s[i] - '0')) % k;
    }
    return {best, where};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    long long k;
    cin >> s >> k;
    auto [value, where] = bestDelete(s, k);
    cout << value << ' ' << where << '\n';
    return 0;
}

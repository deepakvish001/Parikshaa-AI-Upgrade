#include <bits/stdc++.h>
using namespace std;

long long sumBestTags(const string& s, int k) {
    const long long mod = 1000000007, tenth = 700000005;
    int n = s.size();
    vector<long long> power(n + 1, 1), suffix(n + 1, 0);
    for (int i = 1; i <= n; i++) power[i] = power[i - 1] * 10 % mod;
    for (int i = n - 1; i >= 0; i--) suffix[i] = ((s[i] - '0') * power[n - 1 - i] + suffix[i + 1]) % mod;
    int start = n - k, tail = start + 1;
    deque<int> run = {s[start] - '0'};
    long long value = s[start] - '0', total = 0;
    for (int i = start; i >= 0; i--) {
        int d = s[i] - '0';
        if (i < start && d >= run.front()) {
            value = (value + d * power[run.size()]) % mod;
            run.push_front(d);
            value = (value - run.back() + mod) * tenth % mod;
            run.pop_back();
        }
        while (tail < n && s[tail] - '0' <= run.back()) {
            run.push_back(s[tail] - '0');
            value = (value * 10 + s[tail] - '0') % mod;
            tail++;
        }
        total = (total + value * power[n - tail] + suffix[tail]) % mod;  // viz: start
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    string s;
    cin >> n >> k >> s;
    cout << sumBestTags(s, k) << '\n';
    return 0;
}

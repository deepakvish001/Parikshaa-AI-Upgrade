#include <bits/stdc++.h>
using namespace std;

const long long M1 = 1000000007LL, M2 = 998244353LL;
vector<long long> h1, h2, w1, w2;

bool same(int a, int b, int len) {
    long long x = (h1[a + len] - h1[a] * w1[len] - h1[b + len] + h1[b] * w1[len]) % M1;
    if (x != 0) return false;
    long long y = (h2[a + len] - h2[a] * w2[len] - h2[b + len] + h2[b] * w2[len]) % M2;
    return y == 0;
}

int nextBad(const string& s, int i, int end, int p) {
    if (i >= end) return end;
    if (s[i] != s[i + p]) return i;
    int low = 1, high = end - i;
    while (low < high) {
        int mid = (low + high + 1) / 2;
        if (same(i, i + p, mid)) low = mid;
        else high = mid - 1;
    }
    return i + low;
}

vector<bool> checkLog(const string& s, const vector<array<int, 3>>& queries) {
    int n = s.size();
    mt19937 gen(chrono::steady_clock::now().time_since_epoch().count());
    long long b1 = 300 + gen() % 900000000, b2 = 300 + gen() % 900000000;
    h1.assign(n + 1, 0), h2.assign(n + 1, 0), w1.assign(n + 1, 1), w2.assign(n + 1, 1);
    for (int i = 0; i < n; i++) {
        h1[i + 1] = (h1[i] * b1 + s[i]) % M1;
        h2[i + 1] = (h2[i] * b2 + s[i]) % M2;
        w1[i + 1] = w1[i] * b1 % M1;
        w2[i + 1] = w2[i] * b2 % M2;
    }
    vector<bool> answers;
    for (auto [l, r, p] : queries) {
        int start = l - 1, end = r - p, found = 0, at = start;
        int bad[3];
        while (found < 3) {
            at = nextBad(s, at, end, p);  // viz: seek
            if (at >= end) break;
            bad[found++] = at;
            at++;
        }
        bool ok = false;
        if (found == 0) ok = true;
        else if (found == 1) ok = bad[0] - p < start || bad[0] + 2 * p >= r;
        else if (found == 2) ok = bad[1] == bad[0] + p && s[bad[0]] == s[bad[0] + 2 * p];
        answers.push_back(ok);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    string s;
    cin >> n >> q >> s;
    vector<array<int, 3>> queries(q);
    for (auto& x : queries) cin >> x[0] >> x[1] >> x[2];
    for (bool ok : checkLog(s, queries)) cout << (ok ? "YES" : "NO") << '\n';
    return 0;
}

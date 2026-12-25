#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;
long long power(long long b, long long e) {
    long long r = 1;
    for (b %= MOD; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

void ntt(vector<long long>& a, bool back) {
    int n = a.size();
    for (int i = 1, j = 0; i < n; i++) {
        int bit = n >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j ^= bit;
        if (i < j) swap(a[i], a[j]);
    }
    vector<long long> root(max(1, n / 2));
    for (int len = 2; len <= n; len <<= 1) {
        int half = len / 2;
        long long w = power(3, (MOD - 1) / len);
        if (back) w = power(w, MOD - 2);
        root[0] = 1;
        for (int i = 1; i < half; i++) root[i] = root[i - 1] * w % MOD;
        for (int s = 0; s < n; s += len)
            for (int i = 0; i < half; i++) {
                long long u = a[s + i], v = a[s + i + half] * root[i] % MOD;
                a[s + i] = u + v >= MOD ? u + v - MOD : u + v;
                a[s + i + half] = u - v < 0 ? u - v + MOD : u - v;
            }
    }
    if (back) {
        long long f = power(n, MOD - 2);
        for (auto& x : a) x = x * f % MOD;
    }
}

vector<long long> multiply(vector<long long> a, vector<long long> b, int keep) {
    int n = 1, need = a.size() + b.size() - 1;
    while (n < need) n <<= 1;
    a.resize(n);
    b.resize(n);
    ntt(a, false);
    ntt(b, false);
    for (int i = 0; i < n; i++) a[i] = a[i] * b[i] % MOD;
    ntt(a, true);
    a.resize(keep);
    return a;
}

// The numbers of allowed splits of one rack into 1, 2, ..., a groups. back[i] is 1 / i!.
vector<long long> splits(int sort_of, int a, const vector<long long>& back) {
    vector<long long> ways(a + 1), sign(a + 1);
    for (int x = 0; x <= a; x++) {
        long long y = (x + MOD - 1) % MOD;
        long long all = sort_of == 1 ? x * power(y, a - 1) : power(y, a) + (a % 2 == 0 ? y : MOD - y);
        ways[x] = all % MOD * back[x] % MOD;
        sign[x] = x % 2 == 0 ? back[x] : MOD - back[x];
    }
    ways = multiply(ways, sign, a + 1);
    ways.erase(ways.begin());
    return ways;
}

// The product over the racks l..r-1; start[i] is the number of flasks before rack i.
vector<long long> product(const vector<pair<int, int>>& racks, const vector<int>& start, int l, int r,
                          const vector<long long>& back) {
    if (start[r] - start[l] == r - l) return {1};  // only single flasks
    if (r - l == 1) return splits(racks[l].first, racks[l].second, back);
    int half = (start[l] + start[r]) / 2, mid = l + 1;
    while (mid < r - 1 && start[mid] < half) mid++;
    vector<long long> a = product(racks, start, l, mid, back), b = product(racks, start, mid, r, back);
    int keep = a.size() + b.size() - 1;
    if (a.size() == 1) return b;
    if (b.size() == 1) return a;
    return multiply(a, b, keep);
}

// racks holds pairs {sort, number of flasks}. Return the number of ways.
long long countPlans(long long k, const vector<pair<int, int>>& racks) {
    int m = racks.size();
    vector<int> start(m + 1, 0);
    for (int i = 0; i < m; i++) start[i + 1] = start[i] + racks[i].second;
    vector<long long> back(start[m] + 1, 1);
    for (int i = 1; i <= start[m]; i++) back[i] = back[i - 1] * i % MOD;
    back[start[m]] = power(back[start[m]], MOD - 2);
    for (int i = start[m]; i > 0; i--) back[i - 1] = back[i] * i % MOD;
    vector<long long> groups = product(racks, start, 0, m, back);  // groups[i] belongs to i + m groups
    long long dyes = 1, answer = 0;
    k = (int)k;
    k = (k % MOD + MOD) % MOD;
    for (int i = 0; i + 1 < m; i++) dyes = dyes * ((k - i + MOD) % MOD) % MOD;
    for (int i = 0; i < (int)groups.size(); i++) {
        dyes = dyes * ((k - (i + m) + 1 + MOD) % MOD) % MOD;
        answer = (answer + groups[i] * dyes) % MOD;  // viz: dye
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    long long k;
    cin >> m >> k;
    vector<pair<int, int>> racks(m);
    for (auto& rack : racks) cin >> rack.first >> rack.second;
    cout << countPlans(k, racks) << '\n';
    return 0;
}

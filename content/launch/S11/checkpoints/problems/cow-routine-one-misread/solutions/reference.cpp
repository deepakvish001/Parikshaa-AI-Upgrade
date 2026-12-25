#include <bits/stdc++.h>
using namespace std;

static vector<int> zArray(const string& s) {
    int n = s.size(), left = 0, right = 0;
    vector<int> z(n, 0);
    z[0] = n;
    for (int i = 1; i < n; i++) {
        int k = 0;
        if (i < right) k = std::min(right - i, z[i - left]);
        while (i + k < n && s[k] == s[i + k]) k++;
        z[i] = k;
        if (i + k > right) left = i, right = i + k;
    }
    return z;
}
// Return {smallest possible routine, number of possible routines}.
pair<int, int> routines(const string& s) {
    int n = s.size();
    vector<int> z = zArray(s), back = zArray(string(s.rbegin(), s.rend()));
    const long long mod = 67108859;
    mt19937 gen(chrono::steady_clock::now().time_since_epoch().count());
    long long base = 1000 + gen() % (mod - 2000);
    vector<long long> h(n + 1, 0), power(n + 1, 1);
    for (int i = 0; i < n; i++) {
        h[i + 1] = (h[i] * base + s[i]) % mod;
        power[i + 1] = power[i] * base % mod;
    }
    auto part = [&](int a, int size) { return ((h[a + size] - h[a] * power[size]) % mod + mod) % mod; };
    int smallest = 0, total = 0;
    for (int p = 1; p < n; p++) {
        int first = z[p];
        int last = n - p - 1 - back[p];
        bool good = false;
        if (first == n - p) good = true;
        else if (first == last) good = first < p || first + 2 * p >= n;
        else if (last - first == p && s[first] == s[last + p]) good = part(first + 1, p - 1) == part(first + p + 1, p - 1);
        total += good;  // viz: try
        if (good && smallest == 0) smallest = p;
    }
    return {smallest, total};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    auto [smallest, total] = routines(s);
    cout << smallest << ' ' << total << '\n';
    return 0;
}

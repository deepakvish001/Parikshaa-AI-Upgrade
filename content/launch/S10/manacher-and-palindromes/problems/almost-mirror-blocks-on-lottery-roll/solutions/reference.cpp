#include <bits/stdc++.h>
using namespace std;

long long almostLucky(const string& s) {
    const unsigned long long P = 2147483647ULL, BASE = 131542ULL;
    int n = s.size();
    string u = s + string(s.rbegin(), s.rend());
    vector<unsigned long long> h(2 * n + 1, 0), pw(2 * n + 1, 1);
    for (int j = 0; j < 2 * n; j++) {
        h[j + 1] = (h[j] * BASE + u[j]) % P;
        pw[j + 1] = pw[j] * BASE % P;
    }
    auto get = [&](int from, int len) { return (h[from + len] + P * P - h[from] * pw[len]) % P; };
    string t = "#";
    for (char c : s) {
        t += c;
        t += '#';
    }
    int m = t.size();
    vector<int> d(m, 0);
    int left = 0, right = -1;
    long long total = 0;
    for (int i = 0; i < m; i++) {
        int k = i > right ? 0 : min(d[left + right - i], right - i);
        while (i - k - 1 >= 0 && i + k + 1 < m && t[i - k - 1] == t[i + k + 1]) k++;
        d[i] = k;
        if (i + k > right) left = i - k, right = i + k;
        int a = (i - k) / 2, b = a + k;
        total += (k + 1) / 2;
        if (a > 0 && b < n) {
            int more = 0, high = min(a - 1, n - b - 1);
            int x = b + 1, y = 2 * n - a + 1;
            while (more < high) {
                int mid = (more + high + 1) / 2;
                if (get(x, mid) == get(y, mid)) more = mid;
                else high = mid - 1;
            }
            total += 1 + more;  // viz: skip
        }
    }
    return total;
}

int main() {
    string s;
    cin >> s;
    cout << almostLucky(s) << '\n';
    return 0;
}

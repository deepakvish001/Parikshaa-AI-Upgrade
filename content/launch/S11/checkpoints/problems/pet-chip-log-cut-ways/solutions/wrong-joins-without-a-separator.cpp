#include <bits/stdc++.h>
using namespace std;

const long long M = 1000000007;

vector<int> zValues(const string& s) {
    int n = s.size();
    vector<int> z(n, 0);
    for (int i = 1, l = 0, r = 0; i < n; i++) {
        int k = i < r ? min(r - i, z[i - l]) : 0;
        while (i + k < n && s[k] == s[i + k]) k++;
        z[i] = k;
        if (i + k > r) l = i, r = i + k;
    }
    return z;
}

long long countCuts(const string& p, const string& t) {
    int n = t.size(), m = p.size();
    vector<int> front = zValues(p + t);
    front.insert(front.begin(), 1, 0);
    string rp(p.rbegin(), p.rend()), rt(t.rbegin(), t.rend());
    vector<int> back = zValues(rp + rt);
    back.insert(back.begin(), 1, 0);
    for (int i = 0; i < n; i++) front[m + 1 + i] = min(front[m + 1 + i], n - i), back[m + 1 + i] = min(back[m + 1 + i], n - i);
    vector<long long> tree(n + 2, 0), total(n + 2, 0), ways(n + 1, 0);
    vector<vector<int>> gone(n + 2);
    ways[0] = 1;
    for (int b = 1; b <= n; b++) {
        int a = b - 1;
        total[b] = (total[a] + ways[a]) % M;
        int reach = front[m + 1 + a];
        if (reach > 0) {
            for (int i = a + 1; i <= n; i += i & -i) tree[i] += ways[a];
            gone[a + reach + 1].push_back(a);
        }
        for (int old : gone[b])
            for (int i = old + 1; i <= n; i += i & -i) tree[i] -= ways[old];
        int low = b - back[m + 1 + (n - b)];
        long long found = total[b] - total[low] + M;
        for (int i = low; i > 0; i &= i - 1) found += tree[i];
        ways[b] = found % M;  // viz: end
    }
    return ways[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string p, t;
    cin >> p >> t;
    cout << countCuts(p, t) << '\n';
    return 0;
}

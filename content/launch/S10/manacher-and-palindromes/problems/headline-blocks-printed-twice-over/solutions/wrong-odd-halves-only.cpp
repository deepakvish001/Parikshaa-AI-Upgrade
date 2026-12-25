#include <bits/stdc++.h>
using namespace std;

long long doubledPieces(const string& s) {
    string t = "#";
    for (char c : s) {
        t += c;
        t += '#';
    }
    int m = t.size();
    vector<int> d(m, 0);
    int left = 0, right = -1;
    for (int i = 0; i < m; i++) {
        int k = i > right ? 0 : min(d[left + right - i], right - i);
        while (i - k - 1 >= 0 && i + k + 1 < m && t[i - k - 1] == t[i + k + 1]) k++;
        d[i] = k;
        if (i + k > right) left = i - k, right = i + k;
    }
    vector<vector<int>> ends(2 * m);
    for (int i = 0; i < m; i++) ends[i + d[i]].push_back(i);
    vector<int> tree(m + 1, 0);
    for (int p = 1; p <= m; p++) tree[p] = p & -p;
    for (int i = 0; i < m; i += 2)
        for (int p = i + 1; p <= m; p += p & -p) tree[p]--;
    ends.assign(2 * m, {});
    for (int i = 1; i < m; i += 2) ends[i + d[i]].push_back(i);
    auto below = [&](int p) {
        int got = 0;
        for (; p > 0; p &= p - 1) got += tree[p];
        return got;
    };
    long long total = 0;
    int gone = 0;
    for (int gap = 2; gap < m - 1; gap += 2) {
        for (; gone < gap; gone++)
            for (int i : ends[gone])
                for (int p = i + 1; p <= m; p += p & -p) tree[p]--;
        int half = d[gap] / 2;
        total += below(gap) - below(gap - half);  // viz: gap
    }
    return total;
}

int main() {
    string s;
    cin >> s;
    cout << doubledPieces(s) << '\n';
    return 0;
}

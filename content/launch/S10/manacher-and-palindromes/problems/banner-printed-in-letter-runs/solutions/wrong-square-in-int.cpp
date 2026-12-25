#include <bits/stdc++.h>
using namespace std;

// Return {number of mirror pieces, length of the longest one}.
pair<long long, long long> bannerMirrors(const vector<char>& letters, const vector<long long>& lengths) {
    int m = letters.size();
    vector<long long> pre(m + 1, 0);
    for (int i = 0; i < m; i++) pre[i + 1] = pre[i] + lengths[i];
    auto same = [&](int a, int b) { return letters[a] == letters[b] && lengths[a] == lengths[b]; };
    vector<int> d(m, 0);
    int left = 0, right = 0;
    long long total = 0, longest = 0;
    for (int i = 0; i < m; i++) {
        int r = i < right ? min(d[left + right - i], right - i) : 0;
        while (i - r - 1 >= 0 && i + r + 1 < m && same(i - r - 1, i + r + 1)) r++;
        d[i] = r;
        if (i + r > right) { left = i - r; right = i + r; }
        long long extra = pre[i + r + 1] - pre[i + 1];
        int a = i - r - 1, b = i + r + 1;
        if (a >= 0 && b < m && letters[a] == letters[b]) extra += min(lengths[a], lengths[b]);
        int x = lengths[i];
        total += x * (x + 1) / 2 + extra;
        longest = max(longest, lengths[i] + 2 * extra);  // viz: run
    }
    return {total, longest};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    vector<char> letters(m);
    vector<long long> lengths(m);
    for (int i = 0; i < m; i++) cin >> letters[i] >> lengths[i];
    auto [total, longest] = bannerMirrors(letters, lengths);
    cout << total << ' ' << longest << '\n';
    return 0;
}

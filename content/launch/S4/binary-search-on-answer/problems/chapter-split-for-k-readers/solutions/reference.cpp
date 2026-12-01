#include <bits/stdc++.h>
using namespace std;

// Fewest readers needed if nobody may read more than x pages: give each reader chapters
// in order while they fit. x >= max(p), so every chapter fits on its own.
// Sums reach 10^14, so long long; stop as soon as more than k readers are needed.
int blocksAt(const vector<long long>& p, long long x, int k) {
    int blocks = 1;
    long long cur = 0;
    for (long long v : p) {
        if (cur + v > x) {
            blocks++;
            if (blocks > k) return blocks;
            cur = v;
        } else {
            cur += v;
        }
    }
    return blocks;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> p(n);
    long long longest = 0, total = 0;
    for (auto& v : p) {
        cin >> v;
        longest = max(longest, v);
        total += v;
    }
    // Decision: can the chapters be split into at most k blocks of at most x pages? If x works, x + 1 works.
    // (At most k is enough: k <= n, so a split with fewer blocks can be cut further into exactly k.)
    // lo = max(p): the longest chapter must fit in someone's block. hi = sum(p): 1 block holds everything.
    vector<int> starts;  // the split, filled in after the search
    int pos = 0;
    long long lo = longest, hi = total;
    long long ans = hi;  // viz: range
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        int blocks = blocksAt(p, mid, k);  // viz: mid
        if (blocks <= k) {
            ans = mid;
            hi = mid - 1;  // viz: yes
        } else {
            lo = mid + 1;  // viz: no
        }
    }
    // The split: each reader in turn takes as many chapters as fit in ans pages,
    // but always leaves at least 1 chapter for every reader still to come.
    for (int j = 0; j < k; j++) {
        int start = pos;
        long long cur = 0;
        while (pos < n && cur + p[pos] <= ans && n - (pos + 1) >= k - 1 - j) {
            cur += p[pos];
            pos++;
        }
        starts.push_back(start + 1);  // viz: reader
    }
    string out = to_string(ans) + "\n";
    for (int j = 0; j < k; j++) {
        if (j) out += ' ';
        out += to_string(starts[j]);
    }
    out += '\n';
    cout << out;
    return 0;
}

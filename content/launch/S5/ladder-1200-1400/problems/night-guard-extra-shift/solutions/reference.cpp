#include <bits/stdc++.h>
using namespace std;

// Sort by start and glue overlapping or touching shifts: disjoint covered blocks [s, e).
vector<pair<long long, long long>> mergeShifts(vector<pair<long long, long long>> shifts) {
    sort(shifts.begin(), shifts.end());
    vector<pair<long long, long long>> blocks;
    for (auto& [a, b] : shifts) {
        if (!blocks.empty() && a <= blocks.back().second) {
            blocks.back().second = max(blocks.back().second, b);
        } else {
            blocks.push_back({a, b});
        }
    }
    return blocks;
}

long long bestCover(const vector<pair<long long, long long>>& shifts, long long T, long long D) {
    vector<pair<long long, long long>> blocks = mergeShifts(shifts);
    int k = blocks.size();
    vector<long long> starts(k), pre(k + 1, 0);  // pre[j]: covered minutes in the first j blocks
    for (int j = 0; j < k; j++) {
        starts[j] = blocks[j].first;
        pre[j + 1] = pre[j] + blocks[j].second - blocks[j].first;
    }
    // covered minutes in [0, p)
    auto coveredBefore = [&](long long p) -> long long {
        int j = upper_bound(starts.begin(), starts.end(), p) - starts.begin();
        if (j == 0) return 0;
        return pre[j - 1] + min(blocks[j - 1].second, p) - blocks[j - 1].first;
    };
    // The covered part of a window [x, x + D) is smallest at x = 0, x = T - D, at the end of a
    // block, or where the window's end meets the start of a block.
    vector<long long> cand = {0, T - D};
    for (auto& [s, e] : blocks) {
        if (e <= T - D) cand.push_back(e);
        if (s - D >= 0) cand.push_back(s - D);
    }
    long long least = D;
    for (long long x : cand) {
        long long inside = coveredBefore(x + D) - coveredBefore(x);
        least = min(least, inside);  // viz: window
    }
    return pre[k] + D - least;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long T, D;
    cin >> n >> T >> D;
    vector<pair<long long, long long>> shifts(n);
    for (auto& s : shifts) cin >> s.first >> s.second;
    cout << bestCover(shifts, T, D) << "\n";
    return 0;
}

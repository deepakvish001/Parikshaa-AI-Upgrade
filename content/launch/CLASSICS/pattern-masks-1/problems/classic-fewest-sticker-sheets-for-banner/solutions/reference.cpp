#include <bits/stdc++.h>
using namespace std;

// Return the fewest sheets that spell target, or -1.
int minSheets(const string& target, const vector<string>& sheets) {
    int m = target.size();
    int full = (1 << m) - 1, far = m + 1;
    vector<array<int, 26>> letters;
    for (const string& word : sheets) {
        array<int, 26> have{};
        for (char c : word) have[c - 'a']++;
        letters.push_back(have);
    }
    vector<int> best(full + 1, far);
    best[0] = 0;
    for (int mask = 0; mask < full; mask++) {
        if (best[mask] >= far) continue;
        int first = __builtin_ctz(~mask);
        for (const auto& sheet : letters) {
            if (sheet[target[first] - 'a'] == 0) continue;
            array<int, 26> left = sheet;
            int after = mask;
            for (int i = first; i < m; i++) {
                int c = target[i] - 'a';
                if (!(after >> i & 1) && left[c] > 0) {
                    after |= 1 << i;
                    left[c]--;
                }
            }
            best[after] = min(best[after], best[mask] + 1);  // viz: peel
        }
    }
    return best[full] < far ? best[full] : -1;
}

int main() {
    string target;
    int n;
    cin >> target >> n;
    vector<string> sheets(n);
    for (auto& s : sheets) cin >> s;
    cout << minSheets(target, sheets) << '\n';
    return 0;
}

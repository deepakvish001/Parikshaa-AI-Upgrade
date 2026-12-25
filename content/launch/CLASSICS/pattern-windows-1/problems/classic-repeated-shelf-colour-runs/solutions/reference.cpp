#include <bits/stdc++.h>
using namespace std;

// Return the runs of length k that occur twice or more, in order of first appearance.
vector<string> repeatedRuns(const string& s, int k) {
    int mask = (1 << (2 * k)) - 1;
    vector<int> times(mask + 1, 0);
    vector<int> order;
    vector<int> starts;
    int code = 0;
    for (int i = 0; i < (int)s.size(); i++) {
        int v = s[i] == 'R' ? 0 : s[i] == 'G' ? 1 : s[i] == 'B' ? 2 : 3;
        code = ((code << 2) | v) & mask;
        if (i >= k - 1) {
            times[code]++;  // viz: count
            if (times[code] == 1) {
                order.push_back(code);
                starts.push_back(i - k + 1);
            }
        }
    }
    vector<string> found;
    for (size_t j = 0; j < order.size(); j++)
        if (times[order[j]] > 1) found.push_back(s.substr(starts[j], k));
    return found;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    string s;
    cin >> n >> k >> s;
    vector<string> found = repeatedRuns(s, k);
    cout << found.size() << '\n';
    for (const string& piece : found) cout << piece << '\n';
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

// Bug (speed): counts are kept in an unordered_map, which is right, but every "?" copies all
// the tags into a vector and sorts it by (count, tag). With 5 * 10^4 different tags and
// 5 * 10^4 questions that is about 5 * 10^4 sorts of 5 * 10^4 entries.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q, k;
    cin >> q >> k;
    unordered_map<string, int> cnt;
    string out, w;
    for (int i = 0; i < q; i++) {
        cin >> w;
        if (w != "?") {
            cnt[w]++;
            continue;
        }
        if (cnt.empty()) {
            out += "EMPTY\n";
            continue;
        }
        vector<pair<int, string>> all;
        all.reserve(cnt.size());
        for (auto &kv : cnt) all.push_back({-kv.second, kv.first});
        sort(all.begin(), all.end());
        for (int j = 0; j < k && j < (int)all.size(); j++) {
            if (j) out += ' ';
            out += all[j].second + ' ' + to_string(-all[j].first);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}

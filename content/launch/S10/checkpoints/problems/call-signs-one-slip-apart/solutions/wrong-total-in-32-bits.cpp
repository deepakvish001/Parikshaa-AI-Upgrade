#include <bits/stdc++.h>
using namespace std;

static unsigned long long pack(const string& s) {
    unsigned long long code = 0;
    for (size_t i = 0; i < s.size(); i++) {
        unsigned long long v = s[i] <= '9' ? s[i] - '0' + 1 : s[i] - 'A' + 11;
        code |= v << (6 * i);
    }
    return code;
}
long long closeCalls(const vector<string>& signs) {
    int n = signs.size();
    vector<unsigned long long> all;
    for (const string& s : signs) all.push_back(pack(s));
    sort(all.begin(), all.end());
    auto copies = [&](unsigned long long x) {
        auto range = equal_range(all.begin(), all.end(), x);
        return (long long)(range.second - range.first);
    };
    long long total = 0;
    vector<pair<unsigned long long, unsigned long long>> keys;
    for (int i = 0; i < 8; i++) {
        keys.clear();
        for (unsigned long long x : all)
            if ((x >> (6 * i)) & 63) keys.push_back({x | (63ULL << (6 * i)), x});
        sort(keys.begin(), keys.end());
        long long group = 0, run = 0;
        for (size_t k = 0; k < keys.size(); k++) {
            if (k == 0 || keys[k].first != keys[k - 1].first) group = 0, run = 0;
            else if (keys[k].second != keys[k - 1].second) run = 0;
            total += group - run;
            group++;
            run++;
        }
    }
    for (int k = 0; k < n; k++) {
        unsigned long long x = all[k];  // viz: sign
        for (int i = 0; i < 8; i++) {
            unsigned long long here = (x >> (6 * i)) & 63;
            if (!here) break;
            unsigned long long next_char = (x >> (6 * i + 6)) & 63;
            if (next_char && here < next_char)
                total += copies(x ^ ((here ^ next_char) << (6 * i)) ^ ((here ^ next_char) << (6 * i + 6)));
            if (i == 0 || here != ((x >> (6 * i - 6)) & 63)) {
                unsigned long long low = x & ((1ULL << (6 * i)) - 1);
                total += copies(low | ((x >> (6 * i + 6)) << (6 * i)));
            }
        }
    }
    return (int)total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> signs(n);
    for (string& s : signs) cin >> s;
    cout << closeCalls(signs) << '\n';
    return 0;
}

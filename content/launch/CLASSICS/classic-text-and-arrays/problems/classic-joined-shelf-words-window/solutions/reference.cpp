#include <bits/stdc++.h>
using namespace std;

// Return the 1-based starts where all codes appear joined in some order.
vector<int> joinedStarts(const string& strip, const vector<string>& code) {
    unordered_map<string, int> id;
    vector<int> need;
    for (const string& w : code) {
        auto it = id.emplace(w, (int)need.size());
        if (it.second) need.push_back(0);
        need[it.first->second]++;
    }
    int k = code.size(), L = code[0].size(), n = strip.size();
    vector<int> at(max(0, n - L + 1), -1);
    for (int i = 0; i + L <= n; i++) {
        auto it = id.find(strip.substr(i, L));
        if (it != id.end()) at[i] = it->second;
    }
    vector<int> found, have(need.size(), 0);
    for (int offset = 0; offset < L; offset++) {
        fill(have.begin(), have.end(), 0);
        int left = offset, inside = 0;
        for (int i = offset; i + L <= n; i += L) {
            int w = at[i];
            if (w < 0) {
                for (; left < i; left += L) have[at[left]]--;
                left = i + L;
                inside = 0;
            } else {
                have[w]++;
                inside++;
                while (have[w] > need[w]) {
                    have[at[left]]--;
                    left += L;
                    inside--;
                }
                if (inside == k) found.push_back(left + 1);
            }
            int held = inside;  // viz: piece
            (void)held;
        }
    }
    sort(found.begin(), found.end());
    return found;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    int k, L;
    cin >> s >> k >> L;
    vector<string> code(k);
    for (string& w : code) cin >> w;
    vector<int> found = joinedStarts(s, code);
    cout << found.size() << '\n';
    for (size_t i = 0; i < found.size(); i++) cout << found[i] << (i + 1 < found.size() ? ' ' : '\n');
    return 0;
}

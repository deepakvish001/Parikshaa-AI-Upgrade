#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: no hash map. The (word, count) pairs live in a vector, and every word of
// the speech is looked up by walking the vector. With about 1.3 * 10^5 words that are almost all
// different, that is about 8 * 10^9 string checks.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string line;
    getline(cin, line);
    int m = stoi(line);
    vector<pair<string, int>> count;
    string w;
    for (int k = 0; k < m; k++) {
        if (!getline(cin, line)) line.clear();
        line += ' ';
        for (char ch : line) {
            if (isalpha((unsigned char)ch)) {
                w += (char)tolower((unsigned char)ch);
            } else if (!w.empty()) {
                size_t j = 0;
                while (j < count.size() && count[j].first != w) j++;
                if (j == count.size()) count.push_back({w, 0});
                count[j].second++;
                w.clear();
            }
        }
    }
    string best;
    int bestCount = 0;
    for (const auto& p : count) {
        if (p.second > bestCount || (p.second == bestCount && p.first < best)) {
            best = p.first;
            bestCount = p.second;
        }
    }
    cout << best << ' ' << bestCount << '\n' << count.size() << '\n';
    return 0;
}

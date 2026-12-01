#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string line;
    getline(cin, line);
    int m = stoi(line);
    unordered_map<string, int> count;
    count.reserve(1 << 18);
    string w;
    for (int k = 0; k < m; k++) {
        if (!getline(cin, line)) line.clear();
        line += ' ';                       // a space at the end closes the last word of the line
        for (char ch : line) {
            if (isalpha((unsigned char)ch)) {
                w += (char)tolower((unsigned char)ch);
            } else if (!w.empty()) {
                count[w]++;  // viz: word
                w.clear();
            }
        }
    }
    string best;
    int bestCount = 0;
    for (const auto& kv : count) {
        if (kv.second > bestCount || (kv.second == bestCount && kv.first < best)) {
            best = kv.first;  // viz: best
            bestCount = kv.second;
        }
    }
    cout << best << ' ' << bestCount << '\n' << count.size() << '\n';
    return 0;
}

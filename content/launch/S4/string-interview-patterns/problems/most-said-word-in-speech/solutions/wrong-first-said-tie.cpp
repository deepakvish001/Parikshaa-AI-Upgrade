#include <bits/stdc++.h>
using namespace std;

// Mistake: on a tie it keeps the word that was said first in the speech, not the smallest word.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string line;
    getline(cin, line);
    int m = stoi(line);
    unordered_map<string, int> count;
    vector<string> order;   // words in the order they were first said
    string w;
    for (int k = 0; k < m; k++) {
        if (!getline(cin, line)) line.clear();
        line += ' ';
        for (char ch : line) {
            if (isalpha((unsigned char)ch)) {
                w += (char)tolower((unsigned char)ch);
            } else if (!w.empty()) {
                if (count[w]++ == 0) order.push_back(w);
                w.clear();
            }
        }
    }
    string best;
    int bestCount = 0;
    for (const string& x : order) {
        if (count[x] > bestCount) {
            best = x;
            bestCount = count[x];
        }
    }
    cout << best << ' ' << bestCount << '\n' << count.size() << '\n';
    return 0;
}

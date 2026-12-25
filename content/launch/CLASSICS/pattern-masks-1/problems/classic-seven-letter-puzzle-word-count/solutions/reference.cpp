#include <bits/stdc++.h>
using namespace std;

// Return, for each puzzle, the number of words that fit it.
vector<int> countWords(const vector<string>& words, const vector<string>& puzzles) {
    unordered_map<int, int> seen;
    for (const string& word : words) {
        int mask = 0;
        for (char c : word) mask |= 1 << (c - 'a');
        seen[mask]++;  // viz: make
    }
    vector<int> answer;
    for (const string& puzzle : puzzles) {
        int first = 1 << (puzzle[0] - 'a'), others = 0;
        for (int i = 1; i < 7; i++) others |= 1 << (puzzle[i] - 'a');
        int fit = 0;
        for (int sub = others;; sub = (sub - 1) & others) {
            auto it = seen.find(sub | first);
            if (it != seen.end()) fit += it->second;
            if (sub == 0) break;
        }
        answer.push_back(fit);  // viz: ask
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int w, p;
    cin >> w >> p;
    vector<string> words(w), puzzles(p);
    for (auto& s : words) cin >> s;
    for (auto& s : puzzles) cin >> s;
    vector<int> answer = countWords(words, puzzles);
    for (int i = 0; i < p; i++) cout << (i ? " " : "") << answer[i];
    cout << '\n';
    return 0;
}

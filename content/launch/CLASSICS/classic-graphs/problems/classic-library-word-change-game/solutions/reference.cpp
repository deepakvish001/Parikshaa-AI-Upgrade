#include <bits/stdc++.h>
using namespace std;

// Return the fewest one-letter moves from start to goal, or -1.
int minChanges(const string& start, const string& goal, const vector<string>& words) {
    unordered_set<string> unused(words.begin(), words.end());
    if (!unused.count(goal)) return -1;
    unused.erase(start);
    vector<string> level = {start};
    int moves = 0;
    while (!level.empty()) {
        moves++;
        vector<string> after;
        for (const string& word : level) {
            string other = word;
            for (size_t i = 0; i < word.size(); i++) {
                for (char letter = 'a'; letter <= 'z'; letter++) {
                    other[i] = letter;
                    if (unused.count(other)) {
                        if (other == goal) return moves;  // viz: found
                        unused.erase(other);
                        after.push_back(other);  // viz: queue
                    }
                }
                other[i] = word[i];
            }
        }
        level = after;
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string start, goal;
    int n;
    cin >> start >> goal >> n;
    vector<string> words(n);
    for (auto& w : words) cin >> w;
    cout << minChanges(start, goal, words) << '\n';
    return 0;
}

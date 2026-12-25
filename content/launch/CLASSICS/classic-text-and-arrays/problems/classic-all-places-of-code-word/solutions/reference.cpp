#include <bits/stdc++.h>
using namespace std;

// Return the 1-based start positions of word in tape, left to right.
vector<int> patternStarts(const string& tape, const string& word) {
    int m = word.size();
    vector<int> pi(m, 0);
    for (int i = 1; i < m; i++) {
        int k = pi[i - 1];
        while (k > 0 && word[i] != word[k]) k = pi[k - 1];
        if (word[i] == word[k]) k++;
        pi[i] = k;
    }
    vector<int> found;
    int j = 0;
    for (int i = 0; i < (int)tape.size(); i++) {
        while (j > 0 && tape[i] != word[j]) j = pi[j - 1];
        if (tape[i] == word[j]) j++;
        if (j == m) {
            found.push_back(i - m + 2);
            j = pi[j - 1];
        }
        int matched = j;  // viz: read
        (void)matched;
    }
    return found;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string t, w;
    cin >> t >> w;
    vector<int> found = patternStarts(t, w);
    cout << found.size() << '\n';
    for (size_t i = 0; i < found.size(); i++) cout << found[i] << (i + 1 < found.size() ? ' ' : '\n');
    return 0;
}

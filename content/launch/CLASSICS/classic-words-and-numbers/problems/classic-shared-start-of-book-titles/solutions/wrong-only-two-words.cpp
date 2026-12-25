#include <bits/stdc++.h>
using namespace std;

// Return the longest string that every word starts with ("" if none).
string commonStart(const vector<string>& words) {
    const string& first = words[0];
    size_t keep = first.size();
    for (size_t i = 1; i < words.size() && i < 2; i++) {
        const string& word = words[i];
        size_t same = 0;
        while (same < keep && same < word.size() && word[same] == first[same]) same++;  // viz: match
        keep = same;  // viz: keep
    }
    return first.substr(0, keep);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> words(n);
    for (auto& w : words) cin >> w;
    string answer = commonStart(words);
    cout << (answer.empty() ? "NONE" : answer) << '\n';
    return 0;
}

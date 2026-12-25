#include <bits/stdc++.h>
using namespace std;

static string s_, line_;
static unordered_set<string> known_;
static bool ends_[64];
static vector<string> out_;

static void cut(int i) {
    int n = s_.size();
    if (i == n) {
        out_.push_back(line_);
        return;
    }
    for (int j = i + 1; j <= min(n, i + 10); j++) {
        string word = s_.substr(i, j - i);
        if (ends_[j] && known_.count(word)) {
            size_t before = line_.size();
            if (before) line_ += ' ';
            line_ += word;  // viz: take
            cut(j);
            line_.resize(before);
        }
    }
}
// Return all sentences that s can be cut into, in dictionary order.
vector<string> allSentences(const string& s, const vector<string>& words) {
    s_ = s;
    known_.insert(words.begin(), words.end());
    int n = s.size();
    ends_[n] = true;
    for (int i = n - 1; i >= 0; i--)
        for (int j = i + 1; j <= min(n, i + 10); j++)
            if (ends_[j] && known_.count(s.substr(i, j - i))) ends_[i] = true;
    if (ends_[0]) cut(0);
    return out_;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    int w;
    cin >> s >> w;
    vector<string> words(w);
    for (auto& word : words) cin >> word;
    vector<string> answer = allSentences(s, words);
    cout << answer.size() << '\n';
    for (const string& t : answer) cout << t << '\n';
    return 0;
}

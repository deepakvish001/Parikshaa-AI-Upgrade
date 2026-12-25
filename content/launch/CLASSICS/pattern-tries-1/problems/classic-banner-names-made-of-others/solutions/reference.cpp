#include <bits/stdc++.h>
using namespace std;

// Return the words that are made of two or more other words of the list.
vector<string> joinedNames(const vector<string>& words) {
    vector<array<int, 26>> child(1);
    child[0].fill(0);
    vector<char> ends(1, 0);
    for (const string& word : words) {
        int node = 0;
        for (char ch : word) {
            if (!child[node][ch - 'a']) {
                child[node][ch - 'a'] = child.size();
                child.push_back({});
                ends.push_back(0);
            }
            node = child[node][ch - 'a'];
        }
        ends[node] = 1;
    }
    vector<string> answer;
    for (const string& word : words) {
        int len = word.size();
        vector<char> good(len + 1, 0);
        good[len] = 1;
        for (int start = len - 1; start >= 0; start--) {
            int node = 0;
            for (int end = start + 1; end <= len; end++) {
                node = child[node][word[end - 1] - 'a'];
                if (!node) break;
                if (ends[node] && good[end] && end - start < len) {
                    good[start] = 1;
                    break;
                }
            }
        }
        bool joined = good[0];  // viz: word
        if (joined) answer.push_back(word);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> words(n);
    for (string& w : words) cin >> w;
    vector<string> found = joinedNames(words);
    cout << found.size() << '\n';
    for (const string& w : found) cout << w << '\n';
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

// words are lowercase strings. Return the length of the longest chain.
int longestChain(vector<string> words) {
    stable_sort(words.begin(), words.end(), [](const string& a, const string& b) { return a.size() < b.size(); });
    unordered_map<string, int> best;
    int answer = 0;
    for (const string& word : words) {
        int length = 1;
        for (size_t cut = 0; cut < word.size(); cut++) {
            string shorter = word.substr(0, cut) + word.substr(cut + 1);
            auto it = best.find(shorter);
            if (it != best.end()) length = std::max(length, it->second + 1);  // viz: cut
        }
        best[word] = length;
        answer = std::max(answer, length);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> words(n);
    for (auto& w : words) cin >> w;
    cout << longestChain(words) << '\n';
    return 0;
}

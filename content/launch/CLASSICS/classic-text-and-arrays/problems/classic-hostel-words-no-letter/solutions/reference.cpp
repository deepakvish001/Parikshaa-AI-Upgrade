#include <bits/stdc++.h>
using namespace std;

// Return the largest product of lengths of two words with no common letter.
int bestPair(const vector<string>& words) {
    int n = words.size();
    vector<int> masks(n, 0);
    for (int i = 0; i < n; i++)
        for (char ch : words[i]) masks[i] |= 1 << (ch - 'a');
    int best = 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < i; j++) {
            if ((masks[i] & masks[j]) == 0) best = std::max(best, (int)(words[i].size() * words[j].size()));  // viz: pair
        }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> words(n);
    for (auto& w : words) cin >> w;
    cout << bestPair(words) << '\n';
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

// Return the number of pairs i < j of matching cards.
long long matchingPairs(const vector<string>& words) {
    vector<array<int, 26>> all;
    long long pairs = 0;
    for (const string& word : words) {
        array<int, 26> counts{};
        for (char letter : word) counts[letter - 'a']++;
        for (const auto& other : all) {
            for (int s = 0; s < 26; s++) {
                int t = 0;
                while (t < 26 && other[t] == counts[(s + t) % 26]) t++;
                if (t == 26) { pairs++; break; }
            }
        }
        all.push_back(counts);
    }
    return pairs;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> words(n);
    for (string& word : words) cin >> word;
    cout << matchingPairs(words) << '\n';
    return 0;
}

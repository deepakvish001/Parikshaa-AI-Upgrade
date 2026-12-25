#include <bits/stdc++.h>
using namespace std;

// Return the number of pairs i < j of matching cards.
long long matchingPairs(const vector<string>& words) {
    map<array<int, 26>, int> seen;
    long long pairs = 0;
    for (const string& word : words) {
        array<int, 26> counts{};
        for (char letter : word) counts[letter - 'a']++;
        array<int, 26> key = counts, turned = counts;
        for (int s = 1; s < 26; s++) {
            rotate(turned.begin(), turned.begin() + 1, turned.end());
            if (turned > key) key = turned;
        }
        pairs += seen[key];  // viz: card
        seen[key]++;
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

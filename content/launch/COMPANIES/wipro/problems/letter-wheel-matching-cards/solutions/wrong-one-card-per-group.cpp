#include <bits/stdc++.h>
#pragma GCC optimize("O3,unroll-loops")
#pragma GCC target("avx2")
using namespace std;

// Return the number of pairs i < j of matching cards.
long long matchingPairs(const vector<string>& words) {
    vector<array<int, 52>> groups;  // the counts written twice, so a turn is a shift
    vector<int> cards;
    long long pairs = 0;
    for (const string& word : words) {
        array<int, 26> counts{};
        for (char letter : word) counts[letter - 'a']++;
        bool found = false;
        for (size_t g = 0; g < groups.size() && !found; g++)
            for (int s = 0; s < 26; s++)
                if (memcmp(groups[g].data() + s, counts.data(), sizeof(counts)) == 0) {
                    pairs += cards[g]++;
                    found = true;
                    break;
                }
        if (!found) {
            array<int, 52> twice;
            for (int i = 0; i < 52; i++) twice[i] = counts[i % 26];
            groups.push_back(twice);
            cards.push_back(1);
        }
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

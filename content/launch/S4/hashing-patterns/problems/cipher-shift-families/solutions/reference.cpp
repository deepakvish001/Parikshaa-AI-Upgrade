#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    unordered_map<string, int> groups;   // signature -> how many words have it
    groups.reserve(2 * n + 1);
    string w;
    for (int i = 0; i < n; i++) {
        cin >> w;
        // shift every letter back by the first letter, so the word starts with 'a'
        string key(w.size(), 'a');
        for (size_t j = 0; j < w.size(); j++) key[j] = char('a' + ((w[j] - w[0]) % 26 + 26) % 26);
        groups[key]++;   // viz: word
    }
    int largest = 0;
    for (auto &[k, c] : groups) largest = std::max(largest, c);
    cout << groups.size() << " " << largest << "\n";
    return 0;
}

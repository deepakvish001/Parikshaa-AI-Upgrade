#include <bits/stdc++.h>
using namespace std;

// 26 boxes: box 0 counts 'a', box 1 counts 'b', and so on.
array<int, 26> letterCounts(const string& w) {
    array<int, 26> count{};
    for (char c : w) count[c - 'a']++;
    return count;
}

long long countAnagramPairs(const vector<string>& words) {
    int n = words.size();
    vector<array<int, 26>> sigs;
    for (int i = 0; i < n; i++) {
        sigs.push_back(letterCounts(words[i]));  // viz: sig
    }
    long long pairs = 0;
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (sigs[i] == sigs[j]) {
                pairs++;  // viz: pair
            }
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
    for (int i = 0; i < n; i++) cin >> words[i];
    cout << countAnagramPairs(words) << '\n';
    return 0;
}

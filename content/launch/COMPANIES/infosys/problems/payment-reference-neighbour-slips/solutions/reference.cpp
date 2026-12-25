#include <bits/stdc++.h>
using namespace std;

long long countSlips(int n, int k, const vector<string>& codes) {
    unordered_map<string, int> seen;
    long long total = 0;
    for (int j = 0; j < n; j++) {
        string code = codes[j];
        for (size_t p = 0; p + 1 < code.size(); p++) {
            if (code[p] != code[p + 1]) {
                string other = code;
                swap(other[p], other[p + 1]);
                auto it = seen.find(other);
                if (it != seen.end()) total += it->second;
            }
        }
        seen[code]++;                  // viz: add
        if (j >= k) seen[codes[j - k]]--;  // viz: drop
    }
    return total;
}

int main() {
    int n, k;
    cin >> n >> k;
    vector<string> codes(n);
    for (auto& c : codes) cin >> c;
    cout << countSlips(n, k, codes) << endl;
    return 0;
}

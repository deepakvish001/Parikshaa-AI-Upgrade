#include <bits/stdc++.h>
using namespace std;

// Correct answers, but too slow: the vowels of every piece are counted again from scratch.
// With n = 2 * 10^5 and k = 10^5 that is about 10^5 pieces of 10^5 letters, 10^10 checks.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    int k;
    cin >> s >> k;
    int n = s.size();
    const string vowels = "aeiou";
    int best = -1, start = 0;
    for (int p = 0; p + k <= n; p++) {
        int cnt = 0;
        for (int j = p; j < p + k; j++) {
            if (vowels.find(s[j]) != string::npos) cnt++;
        }
        if (cnt > best) {
            best = cnt;
            start = p + 1;
        }
    }
    cout << best << " " << start << "\n";
    return 0;
}

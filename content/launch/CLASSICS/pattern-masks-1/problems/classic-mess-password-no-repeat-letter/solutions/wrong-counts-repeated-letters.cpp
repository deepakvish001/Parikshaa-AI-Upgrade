#include <bits/stdc++.h>
using namespace std;

// Return the greatest length of a joined text with no repeated letter.
int longestPassword(const vector<string>& words) {
    vector<int> masks(1, 0), lengths(1, 0);
    int best = 0;
    for (const string& word : words) {
        int bits = 0;
        bool usable = true;
        for (char ch : word) {
            int bit = 1 << (ch - 'a');
            if (bits & bit) usable = false;
            bits |= bit;
        }
        {
            int old = masks.size();
            for (int i = 0; i < old; i++) {
                if (masks[i] & bits) continue;
                int joined = masks[i] | bits;
                masks.push_back(joined);
                lengths.push_back(lengths[i] + word.size());
                best = max(best, lengths.back());
            }
        }
        int now = masks.size();  // viz: word
        (void) now;
    }
    return best;
}

int main() {
    int n;
    cin >> n;
    vector<string> words(n);
    for (string& w : words) cin >> w;
    cout << longestPassword(words) << '\n';
    return 0;
}

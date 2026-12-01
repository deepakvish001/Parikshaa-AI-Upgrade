#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: keeps 1 sample word per family and compares every new word with every
// family so far. With 10^5 words that are almost all in different families this is about
// 5 * 10^9 word comparisons.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> reps;
    vector<int> sizes;
    string w;
    for (int i = 0; i < n; i++) {
        cin >> w;
        bool placed = false;
        for (size_t f = 0; f < reps.size() && !placed; f++) {
            const string &r = reps[f];
            if (r.size() != w.size()) continue;
            int k = ((w[0] - r[0]) % 26 + 26) % 26;
            bool ok = true;
            for (size_t j = 1; j < w.size() && ok; j++)
                if ((r[j] - 'a' + k) % 26 != w[j] - 'a') ok = false;
            if (ok) { sizes[f]++; placed = true; }
        }
        if (!placed) { reps.push_back(w); sizes.push_back(1); }
    }
    cout << reps.size() << " " << *max_element(sizes.begin(), sizes.end()) << "\n";
    return 0;
}

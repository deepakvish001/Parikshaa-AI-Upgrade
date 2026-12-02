#include <bits/stdc++.h>
using namespace std;

// Mistake: the letter counts live in a global array that is never cleared, so every test case
// also counts the kites of all the earlier cases. The first case is right; the later ones are not.
int cnt[26];

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        string s;
        cin >> s;
        for (char ch : s) cnt[ch - 'a']++;
        vector<int> counts;
        for (int i = 0; i < 26; i++)
            if (cnt[i] > 0) counts.push_back(cnt[i]);
        sort(counts.rbegin(), counts.rend());
        set<int> used;
        long long removed = 0;
        for (int c : counts) {
            int keep = c;
            while (keep > 0 && used.count(keep)) keep--;
            removed += c - keep;
            if (keep > 0) used.insert(keep);
        }
        cout << removed << "\n";
    }
    return 0;
}

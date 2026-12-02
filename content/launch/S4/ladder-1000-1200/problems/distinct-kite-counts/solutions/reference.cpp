#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        string s;
        cin >> s;
        int cnt[26] = {0};  // a fresh count for every test case
        for (char ch : s) cnt[ch - 'a']++;
        vector<int> counts;
        for (int i = 0; i < 26; i++)
            if (cnt[i] > 0) counts.push_back(cnt[i]);
        sort(counts.rbegin(), counts.rend());  // largest counts first
        set<int> used;
        long long removed = 0;
        for (int c : counts) {
            int keep = c;
            while (keep > 0 && used.count(keep)) keep--;
            removed += c - keep;
            if (keep > 0) used.insert(keep);  // 0 may repeat: that colour leaves the display
            int shown = (int)used.size();  // viz: keep
            (void)shown;
        }
        cout << removed << "\n";  // viz: answer
    }
    return 0;
}

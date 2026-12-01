#include <bits/stdc++.h>
using namespace std;

// Mistake: counts how many times the whole headline needs each word, then prints the first
// headline word whose total need is too high. That word may run out only at a later copy, after
// another word has already run out.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    unordered_map<string, int> have, need;
    for (int i = 0; i < n; i++) {
        string w;
        cin >> w;
        have[w]++;
    }
    int m;
    cin >> m;
    vector<string> head(m);
    for (auto &w : head) {
        cin >> w;
        need[w]++;
    }
    for (auto &w : head) {
        if (need[w] > have[w]) {
            cout << "NO " << w << "\n";
            return 0;
        }
    }
    cout << "YES\n";
    return 0;
}

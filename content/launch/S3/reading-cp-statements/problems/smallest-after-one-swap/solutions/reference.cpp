#include <bits/stdc++.h>
using namespace std;

// goal = sorted(s) is the smallest string any number of swaps could make. At the first
// position i where s differs from it, swap in goal[i] from its LAST position in s.
// No such position: s is already the smallest, and "at most 1 swap" lets us do nothing.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        string s;
        cin >> n >> s;
        string goal = s;
        sort(goal.begin(), goal.end());
        int i = 0;
        while (i < n && s[i] == goal[i]) {
            i++;                                                               // viz: match
        }
        if (i < n) {
            int j = n - 1;
            while (s[j] != goal[i]) j--;
            swap(s[i], s[j]);                                                  // viz: swap
        }
        out += s;                                                              // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}

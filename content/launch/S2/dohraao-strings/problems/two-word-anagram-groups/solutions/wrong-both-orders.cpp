#include <bits/stdc++.h>
using namespace std;

// Wrong: lets j run over every other word, so each pair is counted twice, once as (i, j)
// and once as (j, i). The answer comes out doubled.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<array<int, 26>> sigs(n);
    for (int i = 0; i < n; i++) {
        string w;
        cin >> w;
        sigs[i].fill(0);
        for (char c : w) sigs[i][c - 'a']++;
    }
    long long pairs = 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            if (j != i && sigs[i] == sigs[j]) pairs++;
    cout << pairs << '\n';
    return 0;
}

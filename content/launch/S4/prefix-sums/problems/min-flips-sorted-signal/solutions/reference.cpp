#include <bits/stdc++.h>
using namespace std;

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
        // pre[c] = how many '1' are among the first c lights
        vector<int> pre(n + 1, 0);
        for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + (s[i] == '1');
        int ones = pre[n];
        int best = n;
        // cut c: lights 0..c-1 must be 0, lights c..n-1 must be 1; c = 0 and c = n are allowed
        for (int c = 0; c <= n; c++) {
            int leftOnes = pre[c];
            int rightZeros = (n - c) - (ones - pre[c]);
            int cost = leftOnes + rightZeros;
            best = min(best, cost);   // viz: cut
        }
        out += to_string(best);   // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}

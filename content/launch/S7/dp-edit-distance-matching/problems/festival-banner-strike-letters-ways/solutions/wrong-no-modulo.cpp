#include <bits/stdc++.h>
using namespace std;

int countWays(const string& s, const string& t) {
    const int mod = 1000000007;
    int m = t.size(), last = 0;
    vector<int> ways(m + 1, 0);
    ways[0] = 1;
    for (char c : s) {
        for (int j = m; j >= 1; j--)
            if (t[j - 1] == c) ways[j] = (int)((unsigned)ways[j] + (unsigned)ways[j - 1]);
        last = ways[m];  // viz: letter
    }
    return last;
}

int main() {
    string s, t;
    cin >> s >> t;
    cout << countWays(s, t) << '\n';
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

long long framePairs(const string& s) {
    int n = s.size();
    long long ways = 0;
    for (int d = 1; d < n; d++) {
        long long run = 0;
        for (int x = n - 1 - d; x >= 0; x--) {
            run = s[x] == s[x + d] ? run + 1 : 0;
            ways += min(run, (long long)d);
        }
    }
    return ways;
}

int main() {
    string s;
    cin >> s;
    cout << framePairs(s) << '\n';
    return 0;
}

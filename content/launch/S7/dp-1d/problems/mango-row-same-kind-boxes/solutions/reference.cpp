#include <bits/stdc++.h>
using namespace std;

long long countPackings(const string& s) {
    int n = s.size();
    vector<long long> ways(n + 1, 0);
    ways[0] = 1;
    for (int i = 2; i <= n; i++) {
        long long total = 0;
        if (s[i - 1] == s[i - 2]) {
            total += ways[i - 2];
            if (i >= 3 && s[i - 2] == s[i - 3]) total += ways[i - 3];
        }
        ways[i] = total % 1000000007;  // viz: mango
    }
    return ways[n];
}

int main() {
    string s;
    cin >> s;
    cout << countPackings(s) << '\n';
    return 0;
}

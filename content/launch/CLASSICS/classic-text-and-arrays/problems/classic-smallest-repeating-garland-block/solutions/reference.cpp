#include <bits/stdc++.h>
using namespace std;

// Return the shortest block that repeats 2 or more times to make garland, else "NONE".
string smallestBlock(const string& garland) {
    int n = garland.size();
    vector<int> pi(n, 0);
    for (int i = 1; i < n; i++) {
        int k = pi[i - 1];
        while (k > 0 && garland[i] != garland[k]) k = pi[k - 1];
        if (garland[i] == garland[k]) k++;
        pi[i] = k;  // viz: fill
    }
    int p = n - pi[n - 1];
    if (p < n && n % p == 0) return garland.substr(0, p);
    return "NONE";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s;
    cin >> s;
    cout << smallestBlock(s) << '\n';
    return 0;
}

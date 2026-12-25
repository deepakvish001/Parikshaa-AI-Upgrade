#include <bits/stdc++.h>
using namespace std;

// Return the total number of letters spoken.
long long lettersSpoken(int n, vector<string> codes) {
    sort(codes.begin(), codes.end());
    vector<int> share(n + 1, 0);
    for (int i = 1; i < n; i++) {
        const string& a = codes[i - 1];
        const string& b = codes[i];
        int k = 0;
        while (k < (int)a.size() && k < (int)b.size() && a[k] == b[k]) k++;
        share[i] = k;
    }
    long long total = 0;
    for (int i = 0; i < n; i++) {
        total += min((int)codes[i].size(), max(share[i], share[i + 1]) + 1);  // viz: say
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> codes(n);
    for (auto& code : codes) cin >> code;
    cout << lettersSpoken(n, codes) << '\n';
    return 0;
}

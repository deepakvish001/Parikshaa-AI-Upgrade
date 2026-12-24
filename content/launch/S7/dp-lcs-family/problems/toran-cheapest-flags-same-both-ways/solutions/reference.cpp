#include <bits/stdc++.h>
using namespace std;

int cheapestMirror(const vector<int>& price, const string& s) {
    int n = s.size();
    vector<int> row(n, 0);
    for (int i = n - 2; i >= 0; i--) {
        int inner = 0;
        for (int j = i + 1; j < n; j++) {
            int keep = row[j];
            if (s[i] == s[j]) row[j] = inner;
            else row[j] = std::min(keep + price[s[i] - 'a'], row[j - 1] + price[s[j] - 'a']);
            inner = keep;  // viz: cell
        }
    }
    return row[n - 1];
}

int main() {
    vector<int> price(26);
    for (int& p : price) cin >> p;
    string s;
    cin >> s;
    cout << cheapestMirror(price, s) << '\n';
    return 0;
}

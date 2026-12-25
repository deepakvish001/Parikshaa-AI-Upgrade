#include <bits/stdc++.h>
using namespace std;

// c[i] is the price of the cut after square i (counting from 0).
long long cheapestCuts(const string& s, const vector<int>& c) {
    int n = s.size();
    vector<char> pal(n, 0);
    vector<long long> before(n, 0), best(n, 0);
    for (int j = 0; j < n; j++) {
        if (j > 0) before[j] = best[j - 1] + c[j - 1];
        long long low = before[j];
        for (int i = 0; i < j; i++) {
            pal[i] = s[i] == s[j] && (j - i < 3 || pal[i + 1]);
            if (pal[i]) low = std::min(low, before[i]);
        }
        pal[j] = 1;
        best[j] = low;  // viz: end
    }
    return best[n - 1];
}

int main() {
    string s;
    cin >> s;
    vector<int> c(s.size() - 1);
    for (int& x : c) cin >> x;
    cout << cheapestCuts(s, c) << '\n';
    return 0;
}

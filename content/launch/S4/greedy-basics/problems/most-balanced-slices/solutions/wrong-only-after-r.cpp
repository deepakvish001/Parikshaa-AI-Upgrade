#include <bits/stdc++.h>
using namespace std;

// Mistake: pictures every piece as "some L, then R to close it", so it only cuts when the balance
// returns to 0 on an R. A piece that starts with R and is closed by an L (like RL) is never cut.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    int bal = 0, start = 0;
    vector<int> sizes;
    for (int i = 0; i < n; i++) {
        bal += (s[i] == 'L') ? 1 : -1;
        if (bal == 0 && s[i] == 'R') {
            sizes.push_back(i - start + 1);
            start = i + 1;
        }
    }
    if (start < n) sizes.push_back(n - start);
    cout << sizes.size() << "\n";
    for (size_t j = 0; j < sizes.size(); j++) cout << (j ? " " : "") << sizes[j];
    cout << "\n";
    return 0;
}

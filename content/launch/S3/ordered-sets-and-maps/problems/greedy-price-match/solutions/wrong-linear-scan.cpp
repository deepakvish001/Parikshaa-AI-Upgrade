#include <bits/stdc++.h>
using namespace std;

// Bug (speed): correct answers, but every customer looks at all n cards to find the largest
// free one <= b. With 6 * 10^4 cards and 6 * 10^4 customers that is 3.6 * 10^9 checks.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> cards(n);
    vector<char> used(n, 0);
    for (int &v : cards) cin >> v;
    string out;
    for (int j = 0; j < m; j++) {
        int b;
        cin >> b;
        int best = -1, at = -1;
        for (int i = 0; i < n; i++)
            if (!used[i] && cards[i] <= b && cards[i] > best) {
                best = cards[i];
                at = i;
            }
        if (at >= 0) used[at] = 1;
        out += to_string(best) + '\n';
    }
    cout << out;
    return 0;
}

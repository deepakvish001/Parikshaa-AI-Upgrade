#include <bits/stdc++.h>
using namespace std;

// Correct answers, too slow: copies and sorts every window and compares it with the sorted word.
// That is (n - m + 1) sorts of m letters, about 10^5 * 10^5 * 17 steps when m = n / 2.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s, p;
    cin >> s >> p;
    int n = (int)s.size(), m = (int)p.size();
    sort(p.begin(), p.end());
    long long count = 0;
    int first = -1;
    for (int start = 0; start + m <= n; start++) {
        string w = s.substr(start, m);
        sort(w.begin(), w.end());
        if (w == p) {
            count++;
            if (first == -1) first = start + 1;
        }
    }
    printf("%lld %d\n", count, first);
    return 0;
}

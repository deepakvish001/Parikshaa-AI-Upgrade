#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: for each start i it compares the phrase with the phrase at every other
// start, letter by letter. That is about n^2 comparisons, 4 * 10^10 for 2 * 10^5 notes.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, L;
    string s;
    cin >> n >> L >> s;
    int w = n - L + 1;
    long long answer = 0;
    for (int i = 0; i < w; i++) {
        bool first = true;
        for (int j = 0; j < i && first; j++)
            if (s.compare(j, L, s, i, L) == 0) first = false;
        if (!first) continue;   // this phrase was counted at its first start
        for (int j = i + 1; j < w; j++)
            if (s.compare(j, L, s, i, L) == 0) { answer++; break; }
    }
    cout << answer << '\n';
    return 0;
}

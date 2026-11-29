#include <bits/stdc++.h>
using namespace std;

// Wrong: the best values and names live outside the test loop and are never reset,
// so a later test whose players are all weaker prints the stars of an earlier test.
string batName, bowlName = "NONE", allName;
int bestRuns = -1, bestWk = 0, bestScore = -1;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        for (int i = 0; i < n; i++) {
            string name;
            int runs, wk;
            cin >> name >> runs >> wk;
            if (runs > bestRuns) { bestRuns = runs; batName = name; }
            if (wk > 0 && wk > bestWk) { bestWk = wk; bowlName = name; }
            if (runs + 20 * wk > bestScore) { bestScore = runs + 20 * wk; allName = name; }
        }
        cout << batName << ' ' << bowlName << ' ' << allName << '\n';
    }
    return 0;
}

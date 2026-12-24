#include <bits/stdc++.h>
using namespace std;

int bestScore(const string& a, const string& b, int k) {
    int m = b.size();
    vector<int> best(m + 1, 0), ending(m + 1, 0), nextBest(m + 1, 0), nextEnd(m + 1, 0);
    for (char ch : a) {
        for (int j = 1; j <= m; j++) {
            int top = best[j] > nextBest[j - 1] ? best[j] : nextBest[j - 1];
            nextEnd[j] = 0;
            if (ch == b[j - 1]) {
                int here = best[j - 1] + 1;
                if (ending[j - 1] && ending[j - 1] + 1 + k > here) here = ending[j - 1] + 1 + k;
                nextEnd[j] = here;
                if (here > top) top = here;
            }
            nextBest[j] = top;
        }
        best = nextBest;
        ending = nextEnd;  // viz: row
    }
    return best[m];
}

int main() {
    string a, b;
    int k;
    cin >> a >> b >> k;
    cout << bestScore(a, b, k) << '\n';
    return 0;
}

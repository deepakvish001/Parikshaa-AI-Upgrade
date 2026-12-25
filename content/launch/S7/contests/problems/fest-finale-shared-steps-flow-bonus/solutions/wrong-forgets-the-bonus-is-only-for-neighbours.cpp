#include <bits/stdc++.h>
using namespace std;

int bestShow(const string& a, const string& b, int d) {
    int m = b.size();
    const int none = -1000000000;
    vector<int> best(m + 1, 0), tied(m + 1, none);
    for (char x : a) {
        vector<int> nextBest(m + 1, 0), nextTied(m + 1, none);
        for (int j = 1; j <= m; j++) {
            if (b[j - 1] == x) {
                int value = 1 + (best[j - 1] > 0 ? best[j - 1] + d : 0);
                nextTied[j] = value;  // viz: match
            }
            nextBest[j] = max({best[j], nextBest[j - 1], nextTied[j]});
        }
        best = nextBest;
        tied = nextTied;
    }
    return best[m];
}

int main() {
    int d;
    string a, b;
    cin >> d >> a >> b;
    cout << bestShow(a, b, d) << '\n';
    return 0;
}

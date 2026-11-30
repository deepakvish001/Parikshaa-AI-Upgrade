#include <bits/stdc++.h>
using namespace std;

// One walk: cur* is the streak we are in, best* is the longest streak so far (the first one on a tie).
pair<int, int> longestRain(const vector<int>& rain) {
    int bestLen = 0, bestStart = 0;
    int curLen = 0, curStart = 0;
    for (int i = 0; i < (int)rain.size(); i++) {
        if (rain[i] > 0) {
            if (curLen == 0) curStart = i + 1;  // a new streak starts on day i + 1
            curLen++;
            if (curLen > bestLen) {
                bestLen = curLen;
                bestStart = curStart;  // viz: best
            }
        } else {
            curLen = 0;
        }
    }
    return {bestLen, bestStart};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<int> rain(n);
        for (int i = 0; i < n; i++) cin >> rain[i];
        pair<int, int> best = longestRain(rain);
        string line = to_string(best.first) + " " + to_string(best.second);
        out += line + '\n';  // viz: print
    }
    cout << out;
    return 0;
}

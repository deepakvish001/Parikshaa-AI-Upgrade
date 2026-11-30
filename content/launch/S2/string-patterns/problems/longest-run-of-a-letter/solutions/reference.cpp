#include <bits/stdc++.h>
using namespace std;

// i is where the current run starts; j moves while w[j] is the same letter.
// When j stops, the run is w[i..j-1] with length j - i, and the next run starts at j.
// Every run, the last one too, is measured inside the loop. Strict > keeps the first run on a tie.
string longestRun(const string& w) {
    int n = (int)w.size();
    char bestCh = w[0];
    int bestLen = 0;
    int i = 0;
    while (i < n) {
        int j = i;
        while (j < n && w[j] == w[i]) j++;
        int length = j - i;  // viz: run
        if (length > bestLen) {
            bestLen = length;
            bestCh = w[i];
        }
        i = j;
    }
    return string(1, bestCh) + " " + to_string(bestLen);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string w;
        cin >> w;
        string answer = longestRun(w);
        out += answer;  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}

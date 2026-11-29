#include <bits/stdc++.h>
using namespace std;

// pair compares .first, and only on a tie .second. With key = {-score, name}, the smallest key
// is the highest score, and on equal scores the smallest name. One < does both rules.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    string name;
    int score;
    cin >> name >> score;
    pair<int, string> best = {-score, name};               // viz: first
    for (int i = 1; i < n; i++) {
        cin >> name >> score;
        pair<int, string> key = {-score, name};            // viz: read
        if (key < best) {
            best = key;                                    // viz: take
        }
    }
    // -score fits in int: scores are at least -10^9, so -score is at most 10^9.
    string out = best.second + ' ' + to_string(-best.first) + '\n';   // viz: answer
    cout << out;
    return 0;
}

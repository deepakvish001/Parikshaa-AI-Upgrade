#include <bits/stdc++.h>
using namespace std;

pair<int, int> finalScore(const string& events) {
    int home = 7, away = 7, ours = 0, theirs = 0;
    for (char e : events) {
        if (e == 'W') {
            away--;
            ours++;  // viz: win
            home = min(7, home + 1);
            if (away == 0) {
                ours += 2;
                away = 7;
            }
        } else {
            home--;
            theirs++;  // viz: lose
            away = min(7, away + 1);
            if (home == 0) {
                theirs += 2;
                home = 7;
            }
        }
    }
    return {ours, theirs};
}

int main() {
    string events;
    cin >> events;
    auto [ours, theirs] = finalScore(events);
    cout << ours << ' ' << theirs << '\n';
    return 0;
}

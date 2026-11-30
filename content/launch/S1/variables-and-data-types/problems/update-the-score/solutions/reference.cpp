#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int oldScore, newScore;
    cin >> oldScore >> newScore;               // viz: read
    int score = oldScore;                      // viz: start
    cout << "Before: " << score << "\n";       // viz: show-old
    score = newScore;                          // viz: update
    cout << "After: " << score << "\n";        // viz: show-new
    return 0;
}

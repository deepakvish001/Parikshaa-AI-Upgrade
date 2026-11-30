#include <iostream>
using namespace std;

int main() {
    int oldScore, newScore;
    cin >> oldScore >> newScore;
    int score = oldScore;
    score = newScore;                        // changed too early: the old score is gone
    cout << "Before: " << score << "\n";
    cout << "After: " << score << "\n";
    return 0;
}

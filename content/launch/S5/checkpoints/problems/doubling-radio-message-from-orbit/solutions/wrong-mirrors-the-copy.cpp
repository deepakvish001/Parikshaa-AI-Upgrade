#include <bits/stdc++.h>
using namespace std;

// Return the letter at position m of the message after k rounds.
char signalLetter(int k, int m) {
    bool flipped = false;
    while (true) {
        int middle = 1 << (k - 1);
        if (m == middle) break;  // viz: round
        if (m > middle) {
            m = 2 * middle - m;
            flipped = !flipped;
        }
        k--;
    }
    char letter = char('a' + k - 1);
    return flipped ? char(letter - 'a' + 'A') : letter;
}

int main() {
    int k, m;
    cin >> k >> m;
    cout << signalLetter(k, m) << '\n';
    return 0;
}

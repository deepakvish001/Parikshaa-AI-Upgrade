#include <bits/stdc++.h>
using namespace std;

long long upto(long long n) {
    if (n <= 0) return 0;
    const int SIDE = 161, MID = 80;
    vector<long long> loose(SIDE * SIDE, 0);
    int value = 0, held = 0;
    string text = to_string(n);
    for (size_t i = 0; i < text.size(); i++) {
        int b = text[i] - '0';
        vector<long long> after(SIDE * SIDE, 0);
        auto add = [&](int v, int h, long long ways) { after[(v + MID) * SIDE + h + MID] += ways; };
        for (int s = 0; s < SIDE * SIDE; s++) {
            if (!loose[s]) continue;
            int v = s / SIDE - MID, h = s % SIDE - MID;
            for (int d = 0; d < 10; d++) add(d - min(v, h), v - d, loose[s]);
        }
        if (i == 0) {
            for (int d = 1; d < b; d++) add(d, -d, 1);
            value = b;
            held = -b;
        } else {
            for (int d = 1; d < 10; d++) add(d, -d, 1);
            for (int d = 0; d < b; d++) add(d - min(value, held), value - d, 1);
            int next = b - min(value, held);
            held = value - b;
            value = next;
        }
        loose = after;  // viz: digit
    }
    long long wins = value > 0;
    for (int s = 0; s < SIDE * SIDE; s++)
        if (s / SIDE - MID > 0) wins += loose[s];
    return wins;
}
// Count tickets l..r on which the first player finishes ahead.
long long countStarterWins(long long l, long long r) {
    return upto(r) - upto(l - 1);
}

int main() {
    long long l, r;
    cin >> l >> r;
    cout << countStarterWins(l, r) << '\n';
    return 0;
}

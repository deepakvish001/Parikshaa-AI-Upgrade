#include <bits/stdc++.h>
using namespace std;

vector<array<int, 4>> rules;
int presses = 0;

// one press of the button from the setting (x, y); returns the two new numbers
pair<int, int> ask(int x, int y) {
    if (presses == 900) {
        cout << "Too many questions\n";
        cout.flush();
        exit(0);
    }
    presses++;
    int left = 1, right = 1;
    for (auto& r : rules) {
        if (x >= r[0] && y >= r[1]) {
            left = max(left, r[2]);
            right = max(right, r[3]);
        }
    }
    return {left, right};
}

// Return {x, y}, a setting that ask leaves as it is. Call ask at most 900 times.
pair<int, int> findResting(int n) {
    int cx = 1, cy = 1;
    while (n > 0) {
        auto [nx, ny] = ask(cx, cy);
        if (nx == cx && ny == cy) return {cx, cy};
        cx = nx;
        cy = ny;
    }
    int xLow = 1, xHigh = n, yLow = 1, yHigh = n;
    while (true) {
        int y = (yLow + yHigh) / 2;
        int low = xLow, high = xHigh, x, left, right;
        while (true) {
            x = (low + high) / 2;
            tie(left, right) = ask(x, y);  // viz: press
            if (left == x) break;
            if (left > x) low = x + 1;
            else high = x - 1;
        }
        if (right == y) return {x, y};
        if (right > y) {
            xLow = x;
            yLow = y + 1;
        } else {
            xHigh = x;
            yHigh = y - 1;
        }
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    rules.resize(k);
    for (auto& r : rules) cin >> r[0] >> r[1] >> r[2] >> r[3];
    auto [x, y] = findResting(n);
    cout << x << ' ' << y << '\n';
    return 0;
}

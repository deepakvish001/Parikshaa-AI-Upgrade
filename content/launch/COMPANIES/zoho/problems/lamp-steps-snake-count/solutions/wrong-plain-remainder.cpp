#include <bits/stdc++.h>
using namespace std;

// Return n strings, the picture from top to bottom.
vector<string> lampStairs(int n, int m) {
    vector<string> lines;
    int used = 0;
    for (int i = 1; i <= n; i++) {
        string cards;
        for (int j = 0; j < i; j++) {
            cards += char('0' + (used + 1) % m);
            used++;
        }
        if (i % 2 == 0) reverse(cards.begin(), cards.end());
        string line(n - i, '.');
        for (int j = 0; j < i; j++) {
            if (j) line += '.';
            line += cards[j];
        }
        line += string(n - i, '.');
        lines.push_back(line);  // viz: row
    }
    return lines;
}

int main() {
    int n, m;
    cin >> n >> m;
    for (const string& line : lampStairs(n, m)) cout << line << '\n';
    return 0;
}

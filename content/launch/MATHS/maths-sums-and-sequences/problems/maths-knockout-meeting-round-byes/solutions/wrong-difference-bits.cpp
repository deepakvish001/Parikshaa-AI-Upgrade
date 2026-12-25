#include <bits/stdc++.h>
using namespace std;

// Return {round, byes} for teams a and b among n teams.
pair<int, int> meetRound(int n, int a, int b) {
    int x = a - 1, y = b - 1, size = n;
    int number = 1, byes = 0;
    while (x / 2 != y / 2) {
        if (size % 2 == 1 && (x == size - 1 || y == size - 1)) byes++;
        x /= 2, y /= 2, size = (size + 1) / 2;  // viz: round
        number++;
    }
    int bits = 0;
    for (int gap = abs(a - b); gap > 0; gap /= 2) bits++;
    return {bits, byes};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, a, b;
        cin >> n >> a >> b;
        auto [number, byes] = meetRound(n, a, b);
        cout << number << ' ' << byes << '\n';
    }
    return 0;
}

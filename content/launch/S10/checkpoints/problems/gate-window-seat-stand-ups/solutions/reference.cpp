#include <bits/stdc++.h>
using namespace std;

long long standUps(const vector<int>& rows, const vector<char>& seats) {
    static const int between[6] = {6, 4, 0, 0, 8, 24};
    vector<int> taken(100001, 0);
    long long total = 0;
    for (size_t i = 0; i < rows.size(); i++) {
        int seat = seats[i] - 'A';
        total += __builtin_popcount(taken[rows[i]] & between[seat]);
        taken[rows[i]] |= 1 << seat;  // viz: sit
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int p;
    cin >> p;
    vector<int> rows(p);
    vector<char> seats(p);
    for (int i = 0; i < p; i++) cin >> rows[i] >> seats[i];
    cout << standUps(rows, seats) << '\n';
    return 0;
}

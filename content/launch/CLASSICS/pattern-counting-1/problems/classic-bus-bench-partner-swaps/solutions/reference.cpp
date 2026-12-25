#include <bits/stdc++.h>
using namespace std;

int fewestSwaps(vector<int> seat) {
    int n = seat.size(), swaps = 0;
    vector<int> where(n + 1, 0);
    for (int i = 0; i < n; i++) where[seat[i]] = i;
    for (int i = 0; i < n; i += 2) {
        int first = seat[i];
        int partner = first % 2 == 1 ? first + 1 : first - 1;
        if (seat[i + 1] != partner) {  // viz: bench
            int other = seat[i + 1], j = where[partner];
            seat[i + 1] = partner;
            seat[j] = other;
            where[partner] = i + 1;
            where[other] = j;
            swaps++;
        }
    }
    return swaps;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    cin >> m;
    vector<int> seat(2 * m);
    for (int& x : seat) cin >> x;
    cout << fewestSwaps(seat) << '\n';
    return 0;
}

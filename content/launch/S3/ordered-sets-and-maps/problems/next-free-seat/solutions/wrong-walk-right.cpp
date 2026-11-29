#include <bits/stdc++.h>
using namespace std;

// Bug (speed): the answer is right, but every request walks seat by seat from s. When all
// requests want seat 1, request k walks over k - 1 taken seats: about n^2 / 2 = 5 * 10^9 steps
// for n = q = 10^5.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<char> taken(n + 2, 0);
    string out;
    for (int j = 0; j < q; j++) {
        int seat;
        cin >> seat;
        while (seat <= n && taken[seat]) seat++;
        if (seat > n) {
            out += "NONE\n";
        } else {
            taken[seat] = 1;
            out += to_string(seat) + '\n';
        }
    }
    cout << out;
    return 0;
}

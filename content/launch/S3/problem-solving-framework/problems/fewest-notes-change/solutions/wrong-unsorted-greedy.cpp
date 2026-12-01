#include <bits/stdc++.h>
using namespace std;

// Bug: greedy, but over the notes in the order they were typed in, with 500 first
// ("the most used note") and 2000 after it. Greedy only works from the largest note
// down: 2500 becomes 5 notes of 500 instead of 2000 + 500.
const long long TYPED[10] = {500, 2000, 200, 100, 50, 20, 10, 5, 2, 1};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    for (int i = 0; i < q; i++) {
        long long rest;
        cin >> rest;
        long long got[10], total = 0;
        for (int k = 0; k < 10; k++) {
            got[k] = rest / TYPED[k];
            rest -= got[k] * TYPED[k];
            total += got[k];
        }
        // print in the order 2000 500 200 ... 1
        string line = to_string(total) + " " + to_string(got[1]) + " " + to_string(got[0]);
        for (int k = 2; k < 10; k++) line += " " + to_string(got[k]);
        out += line + "\n";
    }
    cout << out;
    return 0;
}

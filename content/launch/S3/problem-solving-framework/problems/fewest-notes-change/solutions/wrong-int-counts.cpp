#include <bits/stdc++.h>
using namespace std;

// Bug: "a count of notes is small", so counts and the total are int. But 10^18 needs
// 5 * 10^14 notes of 2000, and int stops at 2147483647: the count is cut to 32 bits.
const long long NOTES[10] = {2000, 500, 200, 100, 50, 20, 10, 5, 2, 1};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    for (int i = 0; i < q; i++) {
        long long rest;
        cin >> rest;
        int counts[10], total = 0;
        for (int k = 0; k < 10; k++) {
            counts[k] = rest / NOTES[k];
            rest %= NOTES[k];
            total += counts[k];
        }
        string line = to_string(total);
        for (int k = 0; k < 10; k++) line += " " + to_string(counts[k]);
        out += line + "\n";
    }
    cout << out;
    return 0;
}

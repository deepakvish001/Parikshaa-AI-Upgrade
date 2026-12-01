#include <bits/stdc++.h>
using namespace std;

// Bug: right idea, slow steps. It hands over 1 note at a time: find the largest note
// that fits, subtract it once, repeat. For 10^18 that is 5 * 10^14 loop turns.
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
        long long counts[10] = {0}, total = 0;
        while (rest > 0) {
            int k = 0;
            while (NOTES[k] > rest) k++;
            rest -= NOTES[k];
            counts[k]++;
            total++;
        }
        string line = to_string(total);
        for (int k = 0; k < 10; k++) line += " " + to_string(counts[k]);
        out += line + "\n";
    }
    cout << out;
    return 0;
}

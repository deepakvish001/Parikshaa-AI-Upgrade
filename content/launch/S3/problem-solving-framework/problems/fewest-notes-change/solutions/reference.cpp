#include <bits/stdc++.h>
using namespace std;

// Greedy from the largest note down; it is optimal for this set of notes.
// amount reaches 10^18 and the count of 2000 notes 5 * 10^14: long long everywhere.
const long long NOTES[10] = {2000, 500, 200, 100, 50, 20, 10, 5, 2, 1};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    for (int i = 0; i < q; i++) {
        long long amount;
        cin >> amount;
        long long counts[10], total = 0, rest = amount;
        for (int k = 0; k < 10; k++) {
            long long d = NOTES[k];
            long long take = rest / d;
            rest -= take * d;                                                  // viz: note
            counts[k] = take;
            total += take;
        }
        string line = to_string(total);
        for (int k = 0; k < 10; k++) line += " " + to_string(counts[k]);
        out += line + "\n";                                                    // viz: answer
    }
    cout << out;
    return 0;
}

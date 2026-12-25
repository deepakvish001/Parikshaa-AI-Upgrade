#include <bits/stdc++.h>
using namespace std;

// Return the number of neat stretches.
long long ratioStretches(const string& modes) {
    unordered_map<int, long long> seen;
    seen.reserve(2 * modes.size());
    seen[0] = 1;
    int pairs = 0;
    long long cards = 0, run = 0;
    int total = 0;
    for (char mode : modes) {
        if (mode == 'K') {
            run++;
            cards += run;
        } else {
            run = 0;
            total += mode == 'U' ? 1 : -2;
        }
        pairs += seen[total];
        seen[total]++;  // viz: note
    }
    return pairs - cards;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string modes;
    cin >> n >> modes;
    cout << ratioStretches(modes) << '\n';
    return 0;
}

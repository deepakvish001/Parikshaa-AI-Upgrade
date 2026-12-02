#include <bits/stdc++.h>
using namespace std;

// Slow idea: build the boards 1 at a time, taking each letter from the stock or from the blanks,
// until a board cannot be finished. Correct, but the answer can be about 10^12 boards.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string name;
    cin >> name;
    vector<long long> have(26), need(26, 0);
    for (auto &x : have) cin >> x;
    long long w;
    cin >> w;
    for (char ch : name) need[ch - 'a']++;
    long long boards = 0;
    while (true) {
        long long lack = 0;
        for (int c = 0; c < 26; c++)
            if (need[c] > have[c]) lack += need[c] - have[c];
        if (lack > w) break;
        w -= lack;
        for (int c = 0; c < 26; c++) have[c] = max(0LL, have[c] - need[c]);
        boards++;
    }
    cout << boards << '\n';
    return 0;
}

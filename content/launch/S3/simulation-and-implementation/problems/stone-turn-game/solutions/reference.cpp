#include <bits/stdc++.h>
using namespace std;

// Each pile is simulated on its own (at most 60 halvings), and the order of the turns
// comes from the rules: all piles reach 1 first, then the 1s go from left to right.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& v : a) cin >> v;
    // A turn leaves x - (x + 1) / 2 = x / 2 marbles; count the turns until 0.
    auto turnsFor = [](long long x) {
        int t = 0;
        while (x > 0) {
            x /= 2;
            t++;
        }
        return t;
    };
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int need = turnsFor(a[i]);
        total += need;                                                         // viz: count
    }
    long long firstOne = total - n;
    string letters(n, 'A');
    for (int i = 0; i < n; i++) {
        long long turn = firstOne + i + 1;
        letters[i] = (turn % 2 == 1) ? 'A' : 'B';                              // viz: empty
    }
    string out = to_string(total) + "\n" + letters + "\n";
    cout << out;
    return 0;
}

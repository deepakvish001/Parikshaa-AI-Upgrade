#include <bits/stdc++.h>
using namespace std;

// Slow: for every start chair it counts the g chairs of the block again from scratch. That is n * g steps;
// with 2 * 10^5 chairs and 10^5 cousins it is 2 * 10^10 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    int g = 0;
    for (char ch : s) g += ch - '0';
    int best = 0;
    for (int start = 0; start < n; start++) {
        int inside = 0;
        for (int j = 0; j < g; j++)
            if (s[(start + j) % n] == '1') inside++;
        best = max(best, inside);
    }
    cout << g - best << '\n';
    return 0;
}

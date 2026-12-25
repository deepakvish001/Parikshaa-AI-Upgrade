#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

// n is the upper limit as a string. Return the count modulo MOD.
long long blankCodes(const string& n) {
    int size = n.size();
    string screen;
    vector<int> depth(size), top(size, -1);
    for (int i = 0; i < size; i++) {
        depth[i] = screen.size();
        if (!screen.empty()) top[i] = screen.back() - '0';
        if (!screen.empty() && screen.back() == n[i]) screen.pop_back();
        else screen.push_back(n[i]);
    }
    long long total = screen.empty() ? 1 : 0;
    vector<long long> row(size + 2, 0), next(size + 2, 0);
    row[0] = 1;
    for (int r = 0; r < size; r++) {
        int i = size - 1 - r;
        int h = depth[i], low = i == 0 ? 1 : 0, digit = n[i] - '0';
        total = (total + (digit - low) * row[h + 1]) % MOD;  // viz: branch
        if (h && low <= top[i] && top[i] < digit) total = (total + row[h - 1] - row[h + 1] + MOD) % MOD;
        if (r % 2 == 1 && r + 1 < size) total = (total + 9 * row[1]) % MOD;
        next[0] = 10 * row[1] % MOD;
        for (int d = 1; d <= size; d++) next[d] = (row[d - 1] + 9 * row[d + 1]) % MOD;
        row.swap(next);  // viz: grow
    }
    return total;
}

int main() {
    string n;
    cin >> n;
    cout << blankCodes(n) << '\n';
    return 0;
}

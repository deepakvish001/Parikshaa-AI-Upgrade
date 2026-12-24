#include <bits/stdc++.h>
using namespace std;

long long strongPairs(const vector<int>& code, int d, int k) {
    const int BITS = 17;
    vector<vector<int>> have(BITS);
    for (int b = 0; b < BITS; b++) have[b].assign(1 << (BITS - b), 0);
    long long total = 0;
    for (int j = 0; j < (int)code.size(); j++) {
        int x = code[j];
        if (j > d)
            for (int b = 0; b < BITS; b++) have[b][code[j - d - 1] >> b]--;
        int got = 0;
        for (int b = BITS - 1; b >= 0; b--)
            if (!((k >> b) & 1)) got += have[b][(x >> b) ^ (k >> b) ^ 1];
        got += have[0][x ^ k];
        total += got;  // viz: player
        for (int b = 0; b < BITS; b++) have[b][x >> b]++;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d, k;
    cin >> n >> d >> k;
    vector<int> code(n);
    for (int& x : code) cin >> x;
    cout << strongPairs(code, d, k) << '\n';
    return 0;
}

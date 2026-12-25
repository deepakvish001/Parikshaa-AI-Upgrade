#include <bits/stdc++.h>
using namespace std;

// groups[i] is a string of n characters. Return {struck, status}.
pair<int, string> readLedger(int n, const vector<string>& groups, const vector<int>& parity) {
    vector<unsigned long long> row(n, 0);
    vector<int> value(n, 0);
    int struck = 0;
    for (size_t k = 0; k < groups.size(); k++) {  // viz: line
        unsigned long long mask = 0;
        for (char c : groups[k]) mask = mask * 2 + (c - '0');
        int p = parity[k];
        for (int high = n - 1; high >= 0 && mask; high--) {
            if (!(mask >> high & 1)) continue;
            if (!row[high]) {
                row[high] = mask;
                value[high] = p;
                break;
            }
            mask ^= row[high];
            p ^= value[high];
        }
        if (!mask && p) struck++;
    }
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < i; j++) {
            if ((row[i] >> j & 1) && row[j]) {
                row[i] ^= row[j];
                value[i] ^= value[j];
            }
        }
    }
    string status;
    for (int j = n - 1; j >= 0; j--) {
        if (row[j] == (1ULL << j)) status += value[j] ? 'M' : 'P';
        else status += '?';
    }
    return {struck, status};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<string> groups(m);
    vector<int> parity(m);
    for (int i = 0; i < m; i++) cin >> groups[i] >> parity[i];
    auto answer = readLedger(n, groups, parity);
    cout << answer.first << '\n' << answer.second << '\n';
    return 0;
}

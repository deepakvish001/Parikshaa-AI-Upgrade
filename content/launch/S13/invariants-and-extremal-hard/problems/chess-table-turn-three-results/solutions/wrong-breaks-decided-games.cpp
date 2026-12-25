#include <bits/stdc++.h>
using namespace std;

// table holds n strings of 0 and 1. Return the rows of the smallest table.
vector<string> smallestTable(int n, vector<string> table) {
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (table[i][j] == '0') continue;
            vector<int> came(n, -2), line = {j};
            came[j] = -1;
            int last = -1;
            for (size_t head = 0; head < line.size(); head++) {  // viz: search
                int v = line[head];
                if (v > j && table[v][i] == '1') {
                    last = v;
                    break;
                }
                for (int w = 0; w < n; w++) {
                    if (w == i) continue;
                    if (table[v][w] == '1' && came[w] == -2) {
                        came[w] = v;
                        line.push_back(w);
                    }
                }
            }
            if (last < 0) continue;
            int loser = i;
            while (loser != -1) {
                int winner = last >= 0 ? last : i;
                table[winner][loser] = '0';
                table[loser][winner] = '1';
                if (last < 0) break;
                loser = last;
                last = came[last];
            }
        }
    }
    return table;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> table(n);
    for (auto& row : table) cin >> row;
    for (auto& row : smallestTable(n, table)) cout << row << '\n';
    return 0;
}

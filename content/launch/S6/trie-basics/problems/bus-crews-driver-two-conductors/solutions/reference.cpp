#include <bits/stdc++.h>
using namespace std;

long long bestCrewScore(const vector<string>& drivers, const vector<string>& conductors) {
    vector<array<int, 26>> nxt(1);
    vector<array<int, 2>> passing(1);
    for (int side = 0; side < 2; side++) {
        for (const string& code : side == 0 ? drivers : conductors) {
            int node = 0;
            for (char ch : code) {
                int c = ch - 'a';
                if (nxt[node][c] == 0) {
                    nxt[node][c] = nxt.size();
                    nxt.push_back({});
                    passing.push_back({});
                }
                node = nxt[node][c];
                passing[node][side]++;
            }
        }
    }
    long long total = 0;
    for (size_t node = 1; node < nxt.size(); node++) {
        total += min(passing[node][0], passing[node][1] / 2);  // viz: node
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<string> drivers(n), conductors(m);
    for (auto& s : drivers) cin >> s;
    for (auto& s : conductors) cin >> s;
    cout << bestCrewScore(drivers, conductors) << '\n';
    return 0;
}

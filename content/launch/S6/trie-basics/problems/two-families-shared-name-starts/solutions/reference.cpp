#include <bits/stdc++.h>
using namespace std;

long long sharedLetters(const vector<string>& bride, const vector<string>& groom) {
    vector<array<int, 26>> nxt(1);
    vector<int> through(1, 0);
    for (const string& name : bride) {
        int node = 0;
        for (char ch : name) {
            int c = ch - 'a';
            if (nxt[node][c] == 0) {
                nxt[node][c] = nxt.size();
                nxt.push_back({});
                through.push_back(0);
            }
            node = nxt[node][c];
            through[node]++;
        }
    }
    long long total = 0;
    for (const string& name : groom) {
        int node = 0;
        long long points = 0;
        for (char ch : name) {
            node = nxt[node][ch - 'a'];
            if (node == 0) break;
            points += through[node];
        }
        total += points;  // viz: add
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<string> bride(n), groom(m);
    for (auto& s : bride) cin >> s;
    for (auto& s : groom) cin >> s;
    cout << sharedLetters(bride, groom) << '\n';
    return 0;
}

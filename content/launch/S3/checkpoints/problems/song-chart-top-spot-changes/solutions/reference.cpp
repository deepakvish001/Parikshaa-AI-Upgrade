#include <bits/stdc++.h>
using namespace std;

// Return {number of changes of the top spot, final top song}.
pair<int, int> topChanges(int n, const vector<int>& song) {
    map<int, int> plays;
    int top = song[0];
    int changes = 0;
    for (int i = 0; i < n; i++) {
        int s = song[i];
        plays[s]++;
        if (plays[s] > plays[top]) {  // viz: play
            top = s;
            changes++;
        }
    }
    return {changes, top};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> song(n);
    for (int& v : song) cin >> v;
    auto [changes, top] = topChanges(n, song);
    cout << changes << ' ' << top << '\n';
    return 0;
}

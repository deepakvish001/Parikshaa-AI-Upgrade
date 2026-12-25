#include <bits/stdc++.h>
using namespace std;

// Returns the channel given to each tower.
vector<int> giveChannels(int n, const vector<int>& wishes) {
    vector<int> look(2 * n + 2);
    for (int i = 0; i <= 2 * n + 1; i++) look[i] = i;
    vector<int> given;
    for (int x : wishes) {
        int c = x;
        while (look[c] != c) {
            look[c] = look[look[c]];
            c = look[c];
        }
        given.push_back(c);  // viz: take
        look[c] = c + 1;
    }
    return given;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> wishes(q);
    for (int& x : wishes) cin >> x;
    vector<int> given = giveChannels(n, wishes);
    for (int i = 0; i < q; i++) cout << given[i] << (i + 1 < q ? ' ' : '\n');
    return 0;
}

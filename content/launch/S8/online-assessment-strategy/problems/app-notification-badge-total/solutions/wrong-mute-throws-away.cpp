#include <bits/stdc++.h>
using namespace std;

// Return the badge number after each event.
vector<int> badgeTotals(int k, const vector<char>& kind, const vector<int>& app) {
    vector<int> unread(k + 1, 0);
    vector<bool> muted(k + 1, false);
    vector<int> shown;
    int total = 0;
    for (size_t i = 0; i < kind.size(); i++) {
        int a = app[i];
        if (!muted[a]) total -= unread[a];
        if (kind[i] == 'P') unread[a]++;
        else if (kind[i] == 'R') unread[a] = 0;
        else { muted[a] = !muted[a]; unread[a] = 0; }
        if (!muted[a]) total += unread[a];
        shown.push_back(total);  // viz: event
    }
    return shown;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, q;
    cin >> k >> q;
    vector<char> kind(q);
    vector<int> app(q);
    for (int i = 0; i < q; i++) cin >> kind[i] >> app[i];
    for (int v : badgeTotals(k, kind, app)) cout << v << '\n';
    return 0;
}

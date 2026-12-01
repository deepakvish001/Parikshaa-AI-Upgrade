#include <bits/stdc++.h>
using namespace std;

int n;
vector<int> room, p;
vector<bool> used;
vector<string> ways;

void giveFrom(int i) {
    // Friends 1..i-1 already have a receiver. Choose one for friend i.
    if (i > n) {
        // Base case: everyone gives one gift. Record this way.
        string way;
        for (int k = 1; k <= n; k++) {
            if (k > 1) way += ' ';
            way += to_string(p[k]);
        }
        ways.push_back(way);  // viz: done
        return;
    }
    // Try receivers in increasing order, so the ways come out in dictionary order.
    for (int v = 1; v <= n; v++) {
        if (used[v] || v == i || v == room[i]) continue;  // taken, yourself, or your roommate
        p[i] = v;
        used[v] = true;  // viz: choose
        giveFrom(i + 1);
        used[v] = false;  // undo: v can receive from someone else in later ways
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cin >> n;
    room.assign(n + 1, 0);
    for (int k = 1; k <= n; k++) cin >> room[k];
    p.assign(n + 1, 0);
    used.assign(n + 1, false);
    giveFrom(1);
    string out = to_string(ways.size()) + "\n";
    for (auto& w : ways) {
        out += w;
        out += '\n';
    }
    cout << out;
    return 0;
}

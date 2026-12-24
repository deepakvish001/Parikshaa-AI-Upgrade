#include <bits/stdc++.h>
using namespace std;

bool fitsNotes(int n, const vector<array<int, 3>>& notes, int k) {
    vector<vector<pair<int, int>>> adj(n + 1);
    for (int i = 0; i < k; i++) {
        adj[notes[i][0]].push_back({notes[i][1], notes[i][2]});
        adj[notes[i][1]].push_back({notes[i][0], notes[i][2]});
    }
    vector<int> van(n + 1, -1), stack;
    for (int start = 1; start <= n; start++) {
        if (van[start] >= 0) continue;
        van[start] = 0;
        stack.push_back(start);
        while (!stack.empty()) {
            int u = stack.back();
            stack.pop_back();
            for (auto& e : adj[u]) {
                int want = van[u] ^ e.second;
                if (van[e.first] < 0) {
                    van[e.first] = want;
                    stack.push_back(e.first);
                } else if (van[e.first] != want) {
                    return false;
                }
            }
        }
    }
    return true;
}

// each note is {x, y, flip}: flip is 1 for D and 0 for S.
int firstBadNote(int n, const vector<array<int, 3>>& notes) {
    int m = notes.size(), low = 0, high = m;
    while (low < high) {
        int mid = (low + high + 1) / 2;
        if (fitsNotes(n, notes, mid)) {
            low = mid;  // viz: keep
        } else {
            high = mid - 1;  // viz: cut
        }
    }
    return low < m ? low + 1 : 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> notes(m);
    for (auto& note : notes) {
        char kind;
        cin >> note[0] >> note[1] >> kind;
        note[2] = kind == 'D';
    }
    cout << firstBadNote(n, notes) << '\n';
    return 0;
}

#include <bits/stdc++.h>
using namespace std;

// run[i] is the runs of card i, nxt[i] the card after it (0 = none).
// Return the positions (1 = the head) of every card with exactly x runs.
vector<int> findAll(const vector<int>& run, const vector<int>& nxt, int head, int x) {
    vector<int> found;
    int pos = 0;
    for (int cur = head; cur != 0; cur = nxt[cur]) {
        pos++;  // viz: look
        if (run[cur] == x) {
            found.push_back(pos);  // viz: hit
        }
    }
    return found;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, head, x;
        cin >> n >> head >> x;
        vector<int> run(n + 1, 0), nxt(n + 1, 0);
        for (int i = 1; i <= n; i++) cin >> run[i];
        for (int i = 1; i <= n; i++) cin >> nxt[i];
        vector<int> found = findAll(run, nxt, head, x);
        out += to_string(found.size());
        for (int p : found) {
            out += ' ';
            out += to_string(p);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}

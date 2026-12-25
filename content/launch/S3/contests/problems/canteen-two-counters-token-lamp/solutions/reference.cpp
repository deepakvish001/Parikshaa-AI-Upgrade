#include <bits/stdc++.h>
using namespace std;

// Return {moves of the lamp, longest run of calls from one counter}.
pair<int, int> lampReport(const vector<int>& dosa, const vector<int>& paratha) {
    int n = dosa.size(), m = paratha.size();
    int i = 0, j = 0, moves = 0, run = 0, longest = 0, last = 0, token = 0;
    for (int call = 0; call < n + m; call++) {
        int counter;
        if (j == m || (i < n && dosa[i] < paratha[j])) {
            counter = 1;
            token = dosa[i++];
        } else {
            counter = 2;
            token = paratha[j++];
        }
        if (counter == last) {
            run++;
        } else {
            moves += last ? 1 : 0;
            run = 1;
        }
        if (run > longest) longest = run;
        last = counter;  // viz: call
    }
    return {moves, longest};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> dosa(n), paratha(m);
    for (int& x : dosa) cin >> x;
    for (int& x : paratha) cin >> x;
    auto [moves, longest] = lampReport(dosa, paratha);
    cout << moves << ' ' << longest << '\n';
    return 0;
}

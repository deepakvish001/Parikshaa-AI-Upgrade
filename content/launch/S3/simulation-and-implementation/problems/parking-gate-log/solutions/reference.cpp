#include <bits/stdc++.h>
using namespace std;

// Follow the register line by line. A freed space goes straight to the front of the
// waiting line at the same second; a car that gives up is only marked and skipped later.
const int WAITING = 1, PARKED = 2, GONE = 3;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int c, q;
    cin >> c >> q;
    vector<long long> got(1, -1);  // got[x] = second car x got a space, -1 = never
    vector<int> state(1, 0);
    deque<int> line;
    int freeSpaces = c;
    auto park = [&](int x, long long t) {
        state[x] = PARKED;
        got[x] = t;
    };
    for (int i = 0; i < q; i++) {
        char type;
        cin >> type;
        if (type == 'A') {
            long long t;
            cin >> t;
            got.push_back(-1);
            state.push_back(WAITING);
            int x = (int)got.size() - 1;
            if (freeSpaces > 0) {
                freeSpaces--;
                park(x, t);                                                    // viz: park
            } else {
                line.push_back(x);                                             // viz: wait
            }
        } else {
            int x;
            long long t;
            cin >> x >> t;
            if (state[x] == WAITING) {
                state[x] = GONE;                                               // viz: giveup
                continue;
            }
            state[x] = GONE;
            while (!line.empty() && state[line.front()] == GONE) line.pop_front();
            if (!line.empty()) {
                int y = line.front();
                line.pop_front();
                park(y, t);                                                    // viz: handover
            } else {
                freeSpaces++;                                                  // viz: free
            }
        }
    }
    string out;
    for (size_t x = 1; x < got.size(); x++) out += to_string(got[x]) + "\n";
    cout << out;
    return 0;
}

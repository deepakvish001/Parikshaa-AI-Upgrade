#include <bits/stdc++.h>
using namespace std;

// WRONG: handles the register 1 second at a time. Inside a second, a leave only adds a free
// space and an arrival takes any free space; the waiting line is served at the end of the
// second. So a car arriving in the same second as a leave jumps ahead of the waiting line.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int c, q;
    cin >> c >> q;
    vector<char> type(q);
    vector<long long> tm(q);
    vector<int> who(q, 0);
    for (int i = 0; i < q; i++) {
        cin >> type[i];
        if (type[i] == 'L') cin >> who[i];
        cin >> tm[i];
    }
    vector<long long> got(1, -1);
    vector<int> state(1, 0);  // 1 waiting, 2 parked, 3 gone
    deque<int> line;
    int freeSpaces = c;
    int i = 0;
    while (i < q) {
        int j = i;
        while (j < q && tm[j] == tm[i]) {
            if (type[j] == 'A') {
                got.push_back(-1);
                state.push_back(1);
                int x = (int)got.size() - 1;
                if (freeSpaces > 0) {
                    freeSpaces--;
                    state[x] = 2;
                    got[x] = tm[j];
                } else {
                    line.push_back(x);
                }
            } else {
                int x = who[j];
                if (state[x] == 2) freeSpaces++;
                state[x] = 3;
            }
            j++;
        }
        while (freeSpaces > 0) {
            while (!line.empty() && state[line.front()] == 3) line.pop_front();
            if (line.empty()) break;
            int y = line.front();
            line.pop_front();
            state[y] = 2;
            got[y] = tm[i];
            freeSpaces--;
        }
        i = j;
    }
    string out;
    for (size_t x = 1; x < got.size(); x++) out += to_string(got[x]) + "\n";
    cout << out;
    return 0;
}

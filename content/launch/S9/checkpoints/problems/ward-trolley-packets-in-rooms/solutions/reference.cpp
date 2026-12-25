#include <bits/stdc++.h>
using namespace std;

// Return {rooms with a packet, final room}.
pair<int, int> trolleyRun(int n, const string& commands) {
    vector<int> packet(n + 1, 0);
    int room = 1, step = 1, total = 0;
    for (char cmd : commands) {
        if (cmd == 'T') {  // viz: act
            step = -step;
        } else if (cmd == 'D') {
            packet[room] ^= 1;
            total += packet[room] ? 1 : -1;
        } else if (n > 1) {
            if (room + step < 1 || room + step > n) step = -step;
            room += step;
        }
    }
    return {total, room};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string commands;
    cin >> n >> commands;
    auto [total, room] = trolleyRun(n, commands);
    cout << total << ' ' << room << '\n';
    return 0;
}

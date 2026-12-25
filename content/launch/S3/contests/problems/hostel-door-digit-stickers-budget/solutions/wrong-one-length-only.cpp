#include <bits/stdc++.h>
using namespace std;

pair<long long, long long> labelRooms(long long first, long long s) {
    long long edge = 10, room = first, count = 0;
    int digits = 1;
    while (edge <= first) {
        edge *= 10;
        digits++;
    }
    return {s / digits, s % digits};
    while (true) {
        long long take = min(edge - room, s / digits);
        count += take;  // viz: block
        s -= take * digits;
        if (room + take < edge) return {count, s};
        room = edge;
        edge *= 10;
        digits++;
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        long long first, s;
        cin >> first >> s;
        auto [count, left] = labelRooms(first, s);
        cout << count << ' ' << left << '\n';
    }
    return 0;
}

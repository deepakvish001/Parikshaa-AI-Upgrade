#include <bits/stdc++.h>
using namespace std;

class GymGate {
    int window;
    deque<pair<int, int>> groups;
    long long total = 0;

public:
    GymGate(int window) : window(window) {}
    void enter(int t, int people) {
        groups.push_back({t, people});
        total += people;  // viz: enter
    }
    long long recent(int t) {
        while (!groups.empty() && groups.front().first <= t - window) {
            total -= groups.front().second;
            groups.pop_front();
        }
        return total;  // viz: recent
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int window, q;
    cin >> window >> q;
    GymGate gate(window);
    while (q--) {
        char kind;
        int t, people;
        cin >> kind >> t;
        if (kind == 'E') {
            cin >> people;
            gate.enter(t, people);
        } else {
            cout << gate.recent(t) << '\n';
        }
    }
    return 0;
}

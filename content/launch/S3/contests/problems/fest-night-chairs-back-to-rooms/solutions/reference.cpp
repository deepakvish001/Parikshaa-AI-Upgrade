#include <bits/stdc++.h>
using namespace std;

// One chair went from fromRoom[i] to toRoom[i]. Return the fewest minutes to restore every room.
long long carryMinutes(const vector<int>& fromRoom, const vector<int>& toRoom) {
    map<int, int> balance;
    for (size_t i = 0; i < fromRoom.size(); i++) {
        balance[fromRoom[i]]--;
        balance[toRoom[i]]++;  // viz: move
    }
    map<int, int> extra, missing;
    long long total = 0;
    for (auto& [room, change] : balance) {
        int level = room / 100;
        if (change > 0) {
            extra[level] += change;
            total += change;
        } else if (change < 0) {
            missing[level] -= change;
        }
    }
    long long same = 0;
    for (auto& [level, amount] : extra) same += min(amount, missing[level]);
    return 3 * total - 2 * same;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> fromRoom(n), toRoom(n);
    for (int i = 0; i < n; i++) cin >> fromRoom[i] >> toRoom[i];
    cout << carryMinutes(fromRoom, toRoom) << '\n';
    return 0;
}

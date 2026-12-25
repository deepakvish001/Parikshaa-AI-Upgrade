#include <functional>
#include <iostream>
#include <queue>
#include <utility>
#include <vector>
using namespace std;

class MessHall {
    vector<queue<int>> lines;
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> fronts;

public:
    MessHall(int k) : lines(k + 1) {}
    void join(int line, int roll) {
        lines[line].push(roll);
        if (lines[line].size() == 1) fronts.push({roll, line});
    }
    pair<int, int> serve() {
        if (fronts.empty()) return {-1, -1};
        pair<int, int> best = fronts.top();
        fronts.pop();
        queue<int>& q = lines[best.second];
        q.pop();
        if (!q.empty()) fronts.push({q.front(), best.second});
        return best;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, q;
    cin >> k >> q;
    MessHall hall(k);
    while (q--) {
        int kind;
        cin >> kind;
        if (kind == 1) {
            int line, roll;
            cin >> line >> roll;
            hall.join(line, roll);
        } else {
            pair<int, int> s = hall.serve();
            cout << s.first << ' ' << s.second << '\n';
        }
    }
    return 0;
}

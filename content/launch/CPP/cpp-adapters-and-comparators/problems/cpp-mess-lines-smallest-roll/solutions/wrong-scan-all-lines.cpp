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

    }
    pair<int, int> serve() {
        pair<int, int> best = {-1, -1};
        for (int i = 1; i < (int)lines.size(); i++)
            if (!lines[i].empty() && (best.first < 0 || lines[i].front() < best.first)) best = {lines[i].front(), i};
        if (best.second >= 0) lines[best.second].pop();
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

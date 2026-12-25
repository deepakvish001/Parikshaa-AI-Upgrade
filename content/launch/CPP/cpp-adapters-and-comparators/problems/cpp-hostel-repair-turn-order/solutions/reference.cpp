#include <iostream>
#include <queue>
#include <vector>
using namespace std;

struct Request {
    int id;
    int level;
    int floor;
};

struct ServeLater {
    bool operator()(const Request& a, const Request& b) const {
        if (a.level != b.level) return a.level < b.level;
        if (a.floor != b.floor) return a.floor > b.floor;
        return a.id > b.id;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    priority_queue<Request, vector<Request>, ServeLater> waiting;
    int number = 0;
    while (q--) {
        int kind;
        cin >> kind;
        if (kind == 1) {
            Request r;
            r.id = ++number;
            cin >> r.level >> r.floor;
            waiting.push(r);
        } else if (waiting.empty()) {
            cout << -1 << '\n';
        } else {
            cout << waiting.top().id << '\n';
            waiting.pop();
        }
    }
    return 0;
}

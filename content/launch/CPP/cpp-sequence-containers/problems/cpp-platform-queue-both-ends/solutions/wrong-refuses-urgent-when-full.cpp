#include <deque>
#include <iostream>
using namespace std;

class WindowQueue {
    deque<int> line;
    int cap;

public:
    WindowQueue(int cap) : cap(cap) {}
    int joinBack(int t) {
        if (size() == cap) return 0;
        line.push_back(t);
        return 1;
    }
    int joinFront(int t) {
        int out = -1;
        if (size() == cap) return t;
        if (size() == cap) {
            out = line.back();
            line.pop_back();
        }
        line.push_front(t);
        return out;
    }
    int serve() {
        if (line.empty()) return -1;
        int t = line.front();
        line.pop_front();
        return t;
    }
    int giveUp() {
        if (line.empty()) return -1;
        int t = line.back();
        line.pop_back();
        return t;
    }
    int size() const { return line.size(); }
};

int main() {
    int cap, q;
    cin >> cap >> q;
    WindowQueue first(cap), second(cap);
    while (q--) {
        int w, kind, t = 0;
        cin >> w >> kind;
        if (kind <= 2) cin >> t;
        WindowQueue& line = w == 1 ? first : second;
        int res = kind == 1 ? line.joinBack(t) : kind == 2 ? line.joinFront(t) : kind == 3 ? line.serve() : line.giveUp();
        cout << res << ' ' << line.size() << '\n';
    }
    return 0;
}
